import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  // Get one notice
  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!notice) {
      return res.status(404).json({
        message: "Notice not found",
      });
    }

    return res.status(200).json(notice);
  }

  // Update notice
  if (req.method === "PUT") {
    const {
      title,
      body,
      category,
      priority,
      publishDate,
      image,
    } = req.body;

    if (!title || !body || !publishDate) {
      return res.status(400).json({
        message: "Title, body and publish date are required.",
      });
    }

    if (isNaN(new Date(publishDate).getTime())) {
      return res.status(400).json({
        message: "Invalid publish date.",
      });
    }

    const updatedNotice = await prisma.notice.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        body,
        category,
        priority,
        publishDate: new Date(publishDate),
        image,
      },
    });

    return res.status(200).json(updatedNotice);
  }

  // Delete notice
  if (req.method === "DELETE") {
    await prisma.notice.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      message: "Notice deleted successfully",
    });
  }

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}