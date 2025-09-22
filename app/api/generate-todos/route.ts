import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that generates todo items based on user descriptions. Return only a JSON array of todo objects with 'id' (number) and 'name' (string) properties. Generate 3-5 relevant todos based on the user's description."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    const responseText = completion.choices[0]?.message?.content;
    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    // Clean the response text by removing markdown code blocks
    const cleanedResponse = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    // Parse the JSON response
    let todos;
    try {
      todos = JSON.parse(cleanedResponse);
    } catch (parseError) {
      // If JSON parsing fails, create a fallback todo
      todos = [{ id: 1, name: prompt }];
    }

    return NextResponse.json({ todos });
  } catch (error) {
    console.error('Error generating todos:', error);
    return NextResponse.json(
      { error: 'Failed to generate todos' },
      { status: 500 }
    );
  }
}
