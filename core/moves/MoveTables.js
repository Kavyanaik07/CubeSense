// core/moves/MoveTables.js
import { CORNERS, EDGES } from '../cube/constants.js';

export const BaseMoves = {

    // ================= U =================
    U: {
        cornerPerm: [
            CORNERS.UFL,
            CORNERS.ULB,
            CORNERS.UBR,
            CORNERS.URF,
            CORNERS.DFR,
            CORNERS.DLF,
            CORNERS.DBL,
            CORNERS.DRB
        ],
        cornerOrientDelta: Array(8).fill(0),

        edgePerm: [
            EDGES.UF,
            EDGES.UL,
            EDGES.UB,
            EDGES.UR,
            EDGES.DR,
            EDGES.DF,
            EDGES.DL,
            EDGES.DB,
            EDGES.FR,
            EDGES.FL,
            EDGES.BL,
            EDGES.BR
        ],
        edgeOrientDelta: Array(12).fill(0)
    },

    // ================= D =================
    D: {
        cornerPerm: [
            CORNERS.URF,
            CORNERS.UFL,
            CORNERS.ULB,
            CORNERS.UBR,
            CORNERS.DLF,
            CORNERS.DBL,
            CORNERS.DRB,
            CORNERS.DFR
        ],
        cornerOrientDelta: Array(8).fill(0),

        edgePerm: [
            EDGES.UR,
            EDGES.UF,
            EDGES.UL,
            EDGES.UB,
            EDGES.DF,
            EDGES.DL,
            EDGES.DB,
            EDGES.DR,
            EDGES.FR,
            EDGES.FL,
            EDGES.BL,
            EDGES.BR
        ],
        edgeOrientDelta: Array(12).fill(0)
    },

    // ================= R =================
    R: {
        cornerPerm: [
            CORNERS.DFR,
            CORNERS.UFL,
            CORNERS.ULB,
            CORNERS.URF,
            CORNERS.DRB,
            CORNERS.DLF,
            CORNERS.DBL,
            CORNERS.UBR
        ],
        cornerOrientDelta: [2,0,0,1,1,0,0,2],

        edgePerm: [
            EDGES.FR,
            EDGES.UF,
            EDGES.UL,
            EDGES.UB,
            EDGES.BR,
            EDGES.DF,
            EDGES.DL,
            EDGES.DB,
            EDGES.DR,
            EDGES.FL,
            EDGES.BL,
            EDGES.UR
        ],
        edgeOrientDelta: Array(12).fill(0)
    },

    // ================= L =================
    L: {
        cornerPerm: [
            CORNERS.URF,
            CORNERS.DLF,
            CORNERS.UFL,
            CORNERS.UBR,
            CORNERS.DFR,
            CORNERS.DBL,
            CORNERS.ULB,
            CORNERS.DRB
        ],
        cornerOrientDelta: [0,1,2,0,0,2,1,0],

        edgePerm: [
            EDGES.UR,
            EDGES.UF,
            EDGES.FL,
            EDGES.UB,
            EDGES.DR,
            EDGES.DF,
            EDGES.BL,
            EDGES.DB,
            EDGES.FR,
            EDGES.DL,
            EDGES.UL,
            EDGES.BR
        ],
        edgeOrientDelta: Array(12).fill(0)
    },

    // ================= F =================
    // Front face clockwise rotation
    F: {
        cornerPerm: [
            CORNERS.UFL, // URF <- UFL
            CORNERS.DLF, // UFL <- DLF
            CORNERS.ULB,
            CORNERS.UBR,
            CORNERS.URF, // DFR <- URF
            CORNERS.DFR, // DLF <- DFR
            CORNERS.DBL,
            CORNERS.DRB
        ],

        // Deltas indexed by SOURCE corner index
        cornerOrientDelta: [
            1,2,0,0,2,1,0,0
        ],

        edgePerm: [
            EDGES.UR,
            EDGES.FL,
            EDGES.UL,
            EDGES.UB,
            EDGES.DR,
            EDGES.FR,
            EDGES.DL,
            EDGES.DB,
            EDGES.UF,
            EDGES.DF,
            EDGES.BL,
            EDGES.BR
        ],

        // Edges on the F face (UF, FR, DF, FL) flip orientation.
        edgeOrientDelta: [
            0,1,0,0,0,1,0,0,1,1,0,0
        ]
    },

    // ================= B =================
    B: {
        cornerPerm: [
            CORNERS.URF,
            CORNERS.UFL,
            CORNERS.UBR,
            CORNERS.DRB,
            CORNERS.DFR,
            CORNERS.DLF,
            CORNERS.ULB,
            CORNERS.DBL
        ],
        cornerOrientDelta: [0,0,1,2,0,0,2,1],

        edgePerm: [
            EDGES.UR,
            EDGES.UF,
            EDGES.UL,
            EDGES.BR,
            EDGES.DR,
            EDGES.DF,
            EDGES.DL,
            EDGES.BL,
            EDGES.FR,
            EDGES.FL,
            EDGES.UB,
            EDGES.DB
        ],
        edgeOrientDelta: [0,0,0,1,0,0,0,1,0,0,1,1]
    }
};