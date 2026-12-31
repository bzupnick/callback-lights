import QtQuick 2.6
import "NewYear.js" as N

// The greeting chosen in the app, all of 1 January.
Item {
    id: s
    property date time
    property int level
    property bool lit
    property real t
    property string wish
    property int year
    readonly property bool moving: true
    property bool fresh: true           // the board has to be drawn anew as a whole
    function anew() { fresh = true; board.requestPaint() }
    onWishChanged: anew()
    onYearChanged: anew()
    onLitChanged: anew()                // another language may have been chosen
    onTChanged: if (lit) board.requestPaint()

    Canvas {
        id: board
        anchors.fill: parent
        onPaint: if (s.year) { N.paint(getContext("2d"), s.wish, s.t, s.year, s.fresh); s.fresh = false }
    }
}
