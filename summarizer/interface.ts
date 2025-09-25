export default interface Summary {
  title: string;
  key_points: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  word_count: number;
}