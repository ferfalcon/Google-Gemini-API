export const summarySchema = {
  type: "object",
  properties: {
    title: {
      type: "string",
      description: "A short, human-readable title",
    },
    key_points: {
      type: "array",
      description: "Key takeaways as bullet points.",
      items: {
        type: "string",
      },
      minItems: 3,
      maxItems: 5,
    },
    sentiment: {
      type: "string",
      description: "Overall tone of the text.",
      enum: ["positive", "neutral", "negative"],
    },
    word_count: {
      type: "integer",
      description: "Word count of the original text.",
    },
  },
  required: ["title", "key_points", "sentiment", "word_count"],
  additionalProperties: false,
}
