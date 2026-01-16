import type { Request, Response } from "express";

const info = (req: Request, res: Response) => {
    return res.json({
        success: true,
        message: "API is live",
        error: {},
        data: {}
    })
}

export default { info }