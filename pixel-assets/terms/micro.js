/* Terms of the Image Processing for Microscopy Academy for the index of terms. */
QTerms.add('micro',"Image Processing for Microscopy","micro_academy.html",String.raw`
Axial resolution|micro_volumes.html#axial-resolution|The resolution along the optical axis, three or more times worse than in the image plane.
Background subtraction|micro_filters.html#rolling-ball-background|The removal of a slowly varying background, for example by a rolling ball, before anything is measured.
Binning|micro_pixels.html#binning|Summing neighbouring pixels on the chip, which raises the signal per pixel and lowers the sampling.
Bit depth|micro_pixels.html#bit-depth-and-clipping|The number of grey levels a camera records; too few rounds the data, and the top level clips it.
Colocalisation|micro_measure.html#colocalisation|The overlap of two channels, measured by Pearson or Manders coefficients, which is not the same as interaction.
Deconvolution|micro_restore.html#richardson-lucy|The reversal of blur using the point spread function, done iteratively so that noise is not amplified.
Drift correction|micro_movies.html#drift-correction|The removal of a slow displacement of the whole field, which otherwise looks like directed motion.
Dynamic range|micro_pixels.html#exposure-and-dynamic-range|The ratio of the brightest recordable signal to the noise floor, set by the well depth and the read noise.
Flat field|micro_pixels.html#flat-field|An image of even illumination used to correct the uneven sensitivity across the field.
Gain|micro_pixels.html#camera-gain|The number of electrons per grey level, measured from the slope of the photon transfer curve.
Gaussian blur|micro_filters.html#gaussian-smoothing|Smoothing with a Gaussian kernel, which lowers noise and resolution together in a controlled way.
Hot pixel|micro_pixels.html#hot-pixels|A pixel with an abnormally high dark current, best removed by a median filter rather than by smoothing.
Intensity calibration|micro_measure.html#calibration-and-units|The conversion from grey levels to photons or concentration, needed before intensities can be compared.
Kymograph|micro_movies.html#confined-and-directed|A picture of a line of pixels against time, in which steady motion appears as a straight slope.
Laplacian of Gaussian|micro_filters.html#laplacian-of-gaussian|A filter that responds to spots of a chosen size, the basis of scale-selective detection.
Localisation precision|micro_movies.html#localisation-precision|The uncertainty with which a single emitter can be placed, roughly the width of the spot divided by the square root of the photons.
Mean squared displacement|micro_movies.html#mean-squared-displacement|The average squared distance travelled against lag time, whose slope gives the diffusion coefficient.
Median filter|micro_filters.html#median-filter|A filter that replaces each pixel by the median of its neighbours, removing spikes without blurring edges.
Modulation transfer|micro_restore.html#optical-transfer-function|The contrast an objective passes at each spatial frequency, which stops at the cut-off of the aperture.
Nyquist sampling|micro_pixels.html#sampling-and-nyquist|Pixels must be at most half the smallest resolvable detail, or information is lost for good.
Otsu threshold|micro_segment.html#global-threshold|A threshold chosen to separate two intensity classes as well as possible; it assumes they are both present.
Photobleaching|micro_pixels.html#photobleaching|The irreversible loss of fluorescence under illumination, which makes a time series fade.
Photon transfer curve|micro_pixels.html#camera-gain|Variance against mean signal, whose slope gives the gain and whose intercept gives the read noise.
Pixel size|micro_pixels.html#pixel-size-calibration|The distance in the sample that one pixel covers, measured with a calibration slide, not guessed from the magnification.
Point spread function|micro_restore.html#the-point-spread-function|The three-dimensional image of a point source, which defines the blur of the microscope.
Read noise|micro_pixels.html#read-noise-and-dark|The electronic noise added when a pixel is read, which dominates at low light.
Registration|micro_volumes.html#registration-rigid|The alignment of two images, by a rigid transform when the sample has not deformed and elastically when it has.
Richardson–Lucy deconvolution|micro_restore.html#richardson-lucy|An iterative deconvolution for photon-limited data, which keeps intensities positive and conserves total signal.
Rolling ball|micro_filters.html#rolling-ball-background|A background estimate obtained by rolling a sphere under the intensity surface.
Segmentation|micro_segment.html#global-threshold|The division of an image into objects and background, the step on which every count and size depends.
Shot noise|micro_pixels.html#photon-shot-noise|The √N uncertainty of counting photons, the noise that cannot be removed by a better camera.
Stitching|micro_volumes.html#stitching-tiles|The joining of overlapping tiles into one mosaic, with the shift found by correlating the overlaps.
Structuring element|micro_segment.html#morphological-cleanup|The small shape used by erosion, dilation, opening and closing to tidy a binary mask.
Threshold bias|micro_segment.html#threshold-bias|The systematic change of every measured size when the threshold moves, which matters more than the noise.
Unsharp mask|micro_filters.html#unsharp-mask|Sharpening by subtracting a blurred copy, which also leaves a halo around strong edges.
Variance stabilisation|micro_filters.html#variance-stabilisation|A transform such as Anscombe's that makes photon noise uniform, so ordinary filters behave.
Voxel|micro_volumes.html#volumes-and-surfaces|A three-dimensional pixel; its anisotropic size must be respected when volumes and surfaces are computed.
Watershed|micro_segment.html#watershed-splitting|A segmentation that floods basins from markers, used to separate objects that touch.
Wiener filter|micro_restore.html#wiener-deconvolution|A deconvolution that weights each frequency by its signal-to-noise ratio instead of dividing blindly.
Z-stack|micro_volumes.html#z-stacks-and-sampling|A series of images at different focal planes, which must also be sampled finely enough along the axis.
`);
