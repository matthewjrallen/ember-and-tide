import Foundation

struct Reading {
    let station: String
    let height: Double

    var title: String { "\(station): \(height.formatted()) m" }
}

let beacon = Reading(station: "Lido East", height: 1.82)
print(beacon.title)
