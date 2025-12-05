
import { StreamChat } from "stream-chat";
import dotenv from "dotenv";

dotenv.config();

const serverClient = StreamChat.getInstance(process.env.STREAM_API_KEY, process.env.STREAM_SECRET_KEY);

export async function getStreamToken(req, res) {
  try {
    const userId = req.user.id;

    const token = serverClient.createToken(userId);

    res.status(200).json({ token }); 
  } catch (error) {
    console.log("Error generating stream token:", error.message);
    res.status(500).json({ message: "Error generating stream token" });
  }
}

