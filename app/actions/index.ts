"use server";
import OpenAI from "openai";
import { Message } from "@/components/Chatbot/chatbot";


const openAI = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


/**
 * Chat Completion
 * @param chatMessages
 * @returns
 */
export async function chatCompletion(chatMessages: Message[]) {
  try {
   

    // Chat to be send to OPEN AI
    const chat = [
      { role: "system", content: "You are a helpful assistant" },
      
      ...chatMessages,
    ];
    console.log("CHAT", chat);
    // Response
    const completion = await openAI.chat.completions.create({
      messages: chat as OpenAI.ChatCompletionMessageParam[],
      model: "gpt-4o-mini",
    });
    console.log("COMPLETION", completion);
    if (!completion) {
      throw new Error("Invalid response from OPENAI API!");
    }

    // Bot/Assistant Message
    const assistantMessage = completion.choices[0].message?.content;

    if (!assistantMessage) {
      throw new Error("No message from OPENAI API");
    }

    console.log("COMPLETION", completion.choices[0].message.content);
    return { role: "assistant", content: assistantMessage } as Message;
  } catch (error) {
    console.log(error);
    return {
      role: "assistant",
      content: "I'm sorry, something went wrong. Please ty again later.",
    } as Message;
  }
}
