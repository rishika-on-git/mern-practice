import {config as conf} from "dotenv";;

conf();

const _config = {
    port: process.env.PORT || 3000,
    mongoURI: process.env.MONGODB_URI
};

export const config = Object.freeze(_config);