'use strict';
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('autoprefixer');
const postcss = require('gulp-postcss');
const sassGlob = require('gulp-sass-glob');

const paths = {
    src: './index.scss',
    watch: ['./index.scss', './colors.scss', './src/**/*.scss'],
    dest: './css'
};

// log sass errors and make the process fail, without breaking the watcher
function onSassError(error) {
    process.exitCode = 1;
    sass.logError.call(this, error);
}

const scss = () =>
    gulp
        .src(paths.src)
        .pipe(sassGlob())
        .pipe(
            sass({
                style: 'compressed',
                loadPaths: ['node_modules'],
                silenceDeprecations: ['import', 'global-builtin', 'color-functions']
            }).on('error', onSassError)
        )
        .pipe(postcss([autoprefixer()]))
        .pipe(gulp.dest(paths.dest));

exports.scss = scss;
exports.default = scss;

const watch = () => gulp.watch(paths.watch, scss);

exports.watch = watch;

gulp.task('scss', scss);
gulp.task('watch', watch);
