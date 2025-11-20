// Proxy script to run the automation test inside the frugal-registration app
// This resolves the target path relative to this file so the script can be
// executed from any working directory, e.g. `node automation/register_test.js`
const path = require('path');
const fs = require('fs');

const target = path.join(__dirname, '..', 'frugal-registration', 'src', 'components', 'automation', 'register_test.js');

if (!fs.existsSync(target)) {
	console.error('Test file not found at', target);
	process.exit(1);
}

require(target);
