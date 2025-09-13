console.log("welcomee");

import app from './src/app.js';

import { config } from './src/config/config.js';

const startSever = () => {
    const port = config.port || 3000;

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

startSever();