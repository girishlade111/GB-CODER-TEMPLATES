import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    status: 'ok',
    framework: 'Next.js',
    router: 'pages-router',
    method: req.method,
    timestamp: new Date().toISOString(),
  });
}
