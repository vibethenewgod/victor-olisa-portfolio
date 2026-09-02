// Transcode a video to web-friendly H.264 using AVFoundation, which ships with
// macOS — no ffmpeg, no Homebrew, nothing to install.
//
//   swift scripts/compress.swift <in.mp4> <out.mp4> [longEdge] [kbps]
//
// Defaults to 1280px on the long edge at 1800kbps: sharp on a phone, sharp in
// the lightbox, and roughly a quarter the size of a camera export. Output is
// fast-start, so it starts playing before it has finished downloading.

import AVFoundation
import Foundation

let args = CommandLine.arguments
guard args.count >= 3 else {
    FileHandle.standardError.write("usage: compress <in> <out> [longEdge] [kbps]\n".data(using: .utf8)!)
    exit(2)
}

let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])
let targetLong = args.count > 3 ? Int(args[3]) ?? 1280 : 1280
let kbps = args.count > 4 ? Int(args[4]) ?? 1800 : 1800

let asset = AVURLAsset(url: inURL)

guard let videoTrack = try await asset.loadTracks(withMediaType: .video).first else {
    FileHandle.standardError.write("no video track\n".data(using: .utf8)!)
    exit(1)
}
let audioTrack = try await asset.loadTracks(withMediaType: .audio).first

let coded = try await videoTrack.load(.naturalSize)
let transform = try await videoTrack.load(.preferredTransform)
let fps = try await videoTrack.load(.nominalFrameRate)

// Scale the coded frame; the display transform rides along untouched.
let scale = min(1.0, CGFloat(targetLong) / max(coded.width, coded.height))
let outW = max(2, Int((coded.width * scale / 2).rounded()) * 2)
let outH = max(2, Int((coded.height * scale / 2).rounded()) * 2)

try? FileManager.default.removeItem(at: outURL)

let reader = try AVAssetReader(asset: asset)
let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true

let readerVideo = AVAssetReaderTrackOutput(
    track: videoTrack,
    outputSettings: [kCVPixelBufferPixelFormatTypeKey as String:
                        kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]
)
readerVideo.alwaysCopiesSampleData = false
reader.add(readerVideo)

var readerAudio: AVAssetReaderTrackOutput?
if let audioTrack {
    let out = AVAssetReaderTrackOutput(
        track: audioTrack,
        outputSettings: [AVFormatIDKey: kAudioFormatLinearPCM]
    )
    out.alwaysCopiesSampleData = false
    reader.add(out)
    readerAudio = out
}

var videoSettings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: outW,
    AVVideoHeightKey: outH,
    AVVideoScalingModeKey: AVVideoScalingModeResizeAspect,
]
videoSettings[AVVideoCompressionPropertiesKey] = [
    AVVideoAverageBitRateKey: kbps * 1000,
    AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
    AVVideoAllowFrameReorderingKey: true,
    AVVideoMaxKeyFrameIntervalDurationKey: 2,
    AVVideoExpectedSourceFrameRateKey: Int(fps.rounded()),
] as [String: Any]

let writerVideo = AVAssetWriterInput(mediaType: .video, outputSettings: videoSettings)
writerVideo.expectsMediaDataInRealTime = false
writerVideo.transform = transform
writer.add(writerVideo)

var writerAudio: AVAssetWriterInput?
if readerAudio != nil {
    let input = AVAssetWriterInput(
        mediaType: .audio,
        outputSettings: [
            AVFormatIDKey: kAudioFormatMPEG4AAC,
            AVNumberOfChannelsKey: 2,
            AVSampleRateKey: 44100,
            AVEncoderBitRateKey: 128_000,
        ]
    )
    input.expectsMediaDataInRealTime = false
    writer.add(input)
    writerAudio = input
}

guard reader.startReading() else {
    FileHandle.standardError.write("reader failed: \(reader.error?.localizedDescription ?? "?")\n".data(using: .utf8)!)
    exit(1)
}
guard writer.startWriting() else {
    FileHandle.standardError.write("writer failed: \(writer.error?.localizedDescription ?? "?")\n".data(using: .utf8)!)
    exit(1)
}
writer.startSession(atSourceTime: .zero)

let group = DispatchGroup()

func pump(_ input: AVAssetWriterInput, _ output: AVAssetReaderOutput, _ label: String) {
    group.enter()
    input.requestMediaDataWhenReady(on: DispatchQueue(label: label)) {
        while input.isReadyForMoreMediaData {
            guard let buf = output.copyNextSampleBuffer() else {
                input.markAsFinished()
                group.leave()
                return
            }
            if !input.append(buf) {
                input.markAsFinished()
                group.leave()
                return
            }
        }
    }
}

pump(writerVideo, readerVideo, "video")
if let writerAudio, let readerAudio { pump(writerAudio, readerAudio, "audio") }

group.wait()

let done = DispatchSemaphore(value: 0)
writer.finishWriting { done.signal() }
done.wait()

guard writer.status == .completed else {
    FileHandle.standardError.write("failed: \(writer.error?.localizedDescription ?? "?")\n".data(using: .utf8)!)
    exit(1)
}

func mb(_ url: URL) -> Double {
    let n = (try? FileManager.default.attributesOfItem(atPath: url.path)[.size] as? Int) ?? 0
    return Double(n ?? 0) / 1_000_000
}
print(String(format: "%@  %.0fMB -> %dx%d  %.1fMB",
             inURL.lastPathComponent, mb(inURL), outW, outH, mb(outURL)))
