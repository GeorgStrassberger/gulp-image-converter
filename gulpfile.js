const fs = require('node:fs')
const { Transform } = require('node:stream')
const gulp = require('gulp')
const scaleImages = require('gulp-scale-images')

/**
 * @typedef {Object} OutputConfig
 * @property {number} maxWidth - Zielbreite in Pixel.
 * @property {number} maxHeight - Zielhoehe in Pixel.
 * @property {'cover'|'contain'|'fill'|'inside'|'outside'} fit - Resize-Strategie fuer Sharp.
 * @property {string} format - Zielformat (z. B. webp, jpeg, png, gif).
 */

/**
 * @typedef {Object} ImageConfig
 * @property {string[]} srcDirs - Eingabeordner, die nach Bildern durchsucht werden.
 * @property {string} dest - Ausgabeverzeichnis fuer konvertierte Bilder.
 * @property {OutputConfig[]} outputs - Ausgabeparameter fuer die Skalierung.
 */

/** @type {ImageConfig} */
const imageConfig = {
    srcDirs: ['images'],
    dest: 'dist',
    outputs: [
        {
            maxWidth: 620,
            maxHeight: 460,
            fit: 'cover',
            metadata: false,
            format: 'webp',
        },
        {
            maxWidth: 620,
            maxHeight: 460,
            fit: 'cover',
            format: 'jpeg',
        },
    ],
}

/**
 * Erzeugt einen Transform-Stream, der jedem Vinyl-File die `file.scale`-Anweisung
 * fuer `gulp-scale-images` hinzufuegt.
 *
 * @param {OutputConfig} scale
 * @returns {Transform}
 */
const addScale = (scale) =>
    new Transform({
        objectMode: true,
        transform(file, _, cb) {
            file.scale = { ...scale }
            cb(null, file)
        },
    })

/**
 * Baut die Glob-Patterns nur fuer wirklich vorhandene Quellordner.
 *
 * @returns {string[]}
 */
const buildSrcGlobs = () =>
    imageConfig.srcDirs
        .filter((dir) => fs.existsSync(dir))
        .map((dir) => `${dir}/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}`)

/**
 * Erzeugt einen Task fuer eine einzelne Output-Variante.
 *
 * @param {OutputConfig} output
 * @returns {() => Promise<void> | NodeJS.ReadWriteStream}
 */
const createVariantTask = (output) => {
    /**
     * @returns {Promise<void> | NodeJS.ReadWriteStream}
     */
    const task = function imageVariantTask() {
        const srcGlobs = buildSrcGlobs()
        if (srcGlobs.length === 0) return Promise.resolve()

        return gulp
            .src(srcGlobs, { encoding: false, allowEmpty: true })
            .pipe(addScale(output))
            .pipe(scaleImages())
            .pipe(gulp.dest(imageConfig.dest))
    }

    task.displayName = `images:${output.format}:${output.maxWidth}x${output.maxHeight}`
    return task
}

const imagesTask = gulp.parallel(...imageConfig.outputs.map(createVariantTask))

gulp.task('images', imagesTask)
exports.images = imagesTask
exports.default = imagesTask
