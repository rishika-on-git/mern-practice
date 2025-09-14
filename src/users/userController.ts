import type { Response , Request , NextFunction } from "express";


const createUser = (req: Request, res: Response, _next: NextFunction) => {
    // Business logic for creating a user
    res.json({ message: "User Registered Successfully" });
}

export default createUser;
