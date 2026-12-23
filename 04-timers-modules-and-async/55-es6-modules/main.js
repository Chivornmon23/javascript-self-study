// ES6 Module = An external file that contains reusable code that can be imported into
//      other JavaScript files.
//      write reusable code for many different apps.
//      can contain variables, classes, functions ... and more 
//      Introduced as part of ECMAScript 2015 update

import { createStopwatch, formatDuration } from "./stopWatch";

const watch = createStopwatch();

watch.start((ms) => {
    console.log(formatDuration(ms));
});

setTimeout(() => {
    watch.pause();
    console.log("Paused: ", formatDuration(watch.getElapsedMs()));
    watch.reset();
}, 1200);

