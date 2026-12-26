window.GOODSS_CONFIG = {
  "field": "GOODS-S",
  "width": 50100,
  "height": 46900,
  "tileSize": 2048,
  "minZoom": 1,
  "initialZoom": 1,
  "maxNativeZoom": 7,
  "maxZoom": 11,
  "downsampleFactor": 1,
  "pixelScaleArcsec": 0.03,
  "orientation": "north-up, east-left",
  "webpQuality": {
    "RGB_ENHANCED": 80,
    "F150W": 80,
    "F277W": 80,
    "F444W": 80
  },
  "tileVersion": "goodss20261205",
  "webpMethod": 2,
  "center": {
    "ra": 53.12604870016444,
    "dec": -27.815505626968775
  },
  "layers": [
    {
      "id": "RGB_ENHANCED",
      "label": "Color \u2014 F150W / F277W / F444W"
    },
    {
      "id": "F150W",
      "label": "F150W \u00b7 1.50 \u03bcm"
    },
    {
      "id": "F277W",
      "label": "F277W \u00b7 2.77 \u03bcm"
    },
    {
      "id": "F444W",
      "label": "F444W \u00b7 4.44 \u03bcm"
    }
  ],
  "wcs": {
    "crpix": [
      25400.5,
      24700.5
    ],
    "crval": [
      53.122751,
      -27.805089
    ],
    "matrix": [
      [
        -8.333333e-06,
        0.0
      ],
      [
        0.0,
        8.333333e-06
      ]
    ]
  },
  "display": {
    "thresholdSigma": 0.4,
    "shadowGamma": 0.65,
    "statistics": {
      "F150W": {
        "median": 0.0005604568868875504,
        "sigma": 0.0028884571427945046,
        "originalLow": -0.0037722288273042068,
        "originalHigh": 1.1113122701644897,
        "sampleCount": 194188
      },
      "F277W": {
        "median": 0.0005240290192887187,
        "sigma": 0.0017136882541934028,
        "originalLow": -0.0020465033620013853,
        "originalHigh": 1.1878682374954224,
        "sampleCount": 203231
      },
      "F444W": {
        "median": 0.000507903634570539,
        "sigma": 0.0019952016185503453,
        "originalLow": -0.002484898793254979,
        "originalHigh": 0.8897275328636169,
        "sampleCount": 224062
      }
    }
  },
  "catalog": {
    "recordBytes": 38,
    "sourceCount": 205983,
    "tileCount": 242,
    "spectroscopicSourceCount": 8579,
    "fluxBandCount": 20,
    "minDisplayZoom": 5,
    "ellipseZoom": 7,
    "maxDisplayRadiusNative": 300,
    "path": "catalog/7/{x}/{y}.bin?v=catalog2"
  },
  "inputs": [
    {
      "band": "F150W",
      "file": "hlsp_goodss_jwst_nircam_all_F150W_030mas_v1.6_drz.fits",
      "bytes": 9398773440,
      "modifiedUTC": "2025-04-27T08:14:55.999009+00:00"
    },
    {
      "band": "F277W",
      "file": "hlsp_goodss_jwst_nircam_all_F277W_030mas_v1.6_drz.fits",
      "bytes": 9398773440,
      "modifiedUTC": "2025-04-28T05:47:37.563793+00:00"
    },
    {
      "band": "F444W",
      "file": "hlsp_goodss_jwst_nircam_all_F444W_030mas_v1.6_drz.fits",
      "bytes": 9398776320,
      "modifiedUTC": "2026-12-05T12:45:21.057932+00:00"
    }
  ],
  "catalogInput": "ALL_CANDELS_JWST_final_goodss_v2.fits"
};
