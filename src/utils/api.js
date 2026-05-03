import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true
})

export const generateProductDescription = async (productName, category) => {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 200,
      messages: [
        {
          role: 'user',
          content: `Generate a compelling product description (100-150 words) for a ${category} product called "${productName}". Focus on benefits, features, and why someone would want to buy it. Be concise and engaging.`
        }
      ]
    })

    return message.content[0].text
  } catch (error) {
    console.error('Failed to generate description:', error)
    return null
  }
}
