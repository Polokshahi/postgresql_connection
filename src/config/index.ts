import path from "path";
import dotenv from 'dotenv';

dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
    connection_string: process.env.CONNECTION_STRING,
    port: process.env.PORT,
    jwt_secret: process.env.JWT_SECRET,
}

export default config;