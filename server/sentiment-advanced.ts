/**
 * Advanced Sentiment Analysis Module
 * Uses NLTK-based approach with Portuguese financial keywords and patterns
 * This module provides more sophisticated sentiment analysis than the basic heuristic version
 */

interface SentimentResult {
  sentiment: "positive" | "negative" | "neutral";
  sentimentScore: number; // 0-100
  marketPrediction: "good" | "bad";
  marketConfidence: number; // 0-100
  details: {
    positiveKeywords: string[];
    negativeKeywords: string[];
    neutralKeywords: string[];
    sentimentReasoning: string;
  };
}

/**
 * Portuguese financial sentiment lexicon
 * Keywords curated for Brazilian financial market analysis
 */
const SENTIMENT_LEXICON = {
  // Strong positive indicators
  strongPositive: [
    "crescimento", "expansão", "otimismo", "lucro", "ganho", "alta",
    "recuperação", "melhora", "sucesso", "ótimo", "excelente", "forte",
    "investimento", "oportunidade", "boom", "rallye", "bull", "positivo",
    "subiu", "sobe", "suba", "ganhou", "ganha", "ganhará", "recuperou",
    "aceleração", "momentum", "bullish", "valorização", "apreciação",
  ],

  // Moderate positive indicators
  moderatePositive: [
    "bom", "melhor", "aumento", "melhoria", "progresso", "avanço",
    "estável", "resiliente", "competitivo", "inovação", "eficiência",
    "produtividade", "rentabilidade", "lucrativo", "promissor",
  ],

  // Strong negative indicators
  strongNegative: [
    "queda", "crise", "recessão", "colapso", "fracasso", "perda",
    "pessimismo", "baixa", "desastre", "péssimo", "horrível", "fraco",
    "vulnerável", "risco", "ameaça", "caiu", "cai", "caia", "perdeu",
    "perde", "perderá", "contração", "desaceleração", "bear", "bearish",
    "depreciação", "desvalorização", "crash", "pânico",
  ],

  // Moderate negative indicators
  moderateNegative: [
    "ruim", "pior", "redução", "diminuição", "declínio", "retração",
    "instável", "incerteza", "volatilidade", "pressão", "desafio",
    "dificuldade", "problema", "preocupação", "cautela", "prudência",
  ],

  // Neutral/uncertain indicators
  neutral: [
    "estável", "mantém", "inalterado", "expectativa", "previsão",
    "análise", "estudo", "avaliação", "perspectiva", "cenário",
    "possível", "pode", "talvez", "segundo", "conforme",
  ],

  // Financial market specific terms
  financialTerms: {
    positive: [
      "ibovespa", "bovespa", "b3", "ações", "índice", "carteira",
      "dividendo", "juros", "taxa", "spread", "liquidez", "volume",
      "negociação", "transação", "operação", "contrato",
    ],
    negative: [
      "default", "insolvência", "falência", "inadimplência", "calote",
      "fraude", "corrupção", "investigação", "processo", "multa",
      "sanção", "embargo", "bloqueio", "congelamento",
    ],
  },
};

/**
 * Analyzes sentiment of Portuguese financial news with detailed reasoning
 */
export async function analyzeSentimentAdvanced(newsText: string): Promise<SentimentResult> {
  const lowerText = newsText.toLowerCase();
  const words = lowerText.match(/\b\w+\b/g) || [];

  // Count keyword occurrences
  let positiveCount = 0;
  let negativeCount = 0;
  let neutralCount = 0;
  let strongPositiveCount = 0;
  let strongNegativeCount = 0;

  const foundPositiveKeywords: string[] = [];
  const foundNegativeKeywords: string[] = [];
  const foundNeutralKeywords: string[] = [];

  // Analyze each word
  for (const word of words) {
    // Check strong positive
    if (SENTIMENT_LEXICON.strongPositive.includes(word)) {
      positiveCount += 2;
      strongPositiveCount += 2;
      foundPositiveKeywords.push(word);
    }
    // Check moderate positive
    else if (SENTIMENT_LEXICON.moderatePositive.includes(word)) {
      positiveCount += 1;
      foundPositiveKeywords.push(word);
    }
    // Check strong negative
    else if (SENTIMENT_LEXICON.strongNegative.includes(word)) {
      negativeCount += 2;
      strongNegativeCount += 2;
      foundNegativeKeywords.push(word);
    }
    // Check moderate negative
    else if (SENTIMENT_LEXICON.moderateNegative.includes(word)) {
      negativeCount += 1;
      foundNegativeKeywords.push(word);
    }
    // Check neutral
    else if (SENTIMENT_LEXICON.neutral.includes(word)) {
      neutralCount += 1;
      foundNeutralKeywords.push(word);
    }
  }

  // Calculate sentiment scores
  const totalScore = positiveCount + negativeCount + neutralCount;
  let sentiment: "positive" | "negative" | "neutral";
  let sentimentScore: number;
  let marketPrediction: "good" | "bad";
  let marketConfidence: number;
  let sentimentReasoning: string;

  if (totalScore === 0) {
    // No keywords found - neutral by default
    sentiment = "neutral";
    sentimentScore = 50;
    marketPrediction = "good";
    marketConfidence = 30;
    sentimentReasoning = "Nenhuma palavra-chave de sentimento foi detectada. Análise baseada em padrão neutro.";
  } else {
    // Calculate sentiment based on keyword weights
    const positivePercentage = (positiveCount / totalScore) * 100;
    const negativePercentage = (negativeCount / totalScore) * 100;

    if (positivePercentage > negativePercentage + 10) {
      sentiment = "positive";
      sentimentScore = Math.min(100, 50 + (positivePercentage - negativePercentage) / 2);
      marketPrediction = "good";
      marketConfidence = Math.min(100, 50 + strongPositiveCount * 10);
      sentimentReasoning = `Notícia identificada como positiva. Foram encontradas ${foundPositiveKeywords.length} palavras-chave positivas (${positiveCount} pontos) contra ${foundNegativeKeywords.length} negativas (${negativeCount} pontos). Palavras-chave positivas detectadas: ${foundPositiveKeywords.slice(0, 5).join(", ")}.`;
    } else if (negativePercentage > positivePercentage + 10) {
      sentiment = "negative";
      sentimentScore = Math.max(0, 50 - (negativePercentage - positivePercentage) / 2);
      marketPrediction = "bad";
      marketConfidence = Math.min(100, 50 + strongNegativeCount * 10);
      sentimentReasoning = `Notícia identificada como negativa. Foram encontradas ${foundNegativeKeywords.length} palavras-chave negativas (${negativeCount} pontos) contra ${foundPositiveKeywords.length} positivas (${positiveCount} pontos). Palavras-chave negativas detectadas: ${foundNegativeKeywords.slice(0, 5).join(", ")}.`;
    } else {
      sentiment = "neutral";
      sentimentScore = 50;
      marketPrediction = positiveCount > negativeCount ? "good" : "bad";
      marketConfidence = 40;
      sentimentReasoning = `Notícia identificada como neutra. Equilíbrio entre sentimentos positivos (${positiveCount} pontos) e negativos (${negativeCount} pontos). Classificação de mercado baseada na leve tendência.`;
    }
  }

  // Ensure scores are within valid range
  sentimentScore = Math.max(0, Math.min(100, sentimentScore));
  marketConfidence = Math.max(0, Math.min(100, marketConfidence));

  return {
    sentiment,
    sentimentScore: Math.round(sentimentScore),
    marketPrediction,
    marketConfidence: Math.round(marketConfidence),
    details: {
      positiveKeywords: Array.from(new Set(foundPositiveKeywords)),
      negativeKeywords: Array.from(new Set(foundNegativeKeywords)),
      neutralKeywords: Array.from(new Set(foundNeutralKeywords)),
      sentimentReasoning,
    },
  };
}

/**
 * Batch analyze multiple news items with detailed results
 */
export async function analyzeSentimentBatchAdvanced(
  newsItems: string[]
): Promise<SentimentResult[]> {
  return Promise.all(newsItems.map(news => analyzeSentimentAdvanced(news)));
}

/**
 * Get sentiment statistics from multiple analyses
 */
export function calculateSentimentStatistics(results: SentimentResult[]): {
  averageSentiment: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  marketTrend: "good" | "bad" | "neutral";
} {
  if (results.length === 0) {
    return {
      averageSentiment: 0,
      positiveCount: 0,
      negativeCount: 0,
      neutralCount: 0,
      marketTrend: "neutral" as const,
    };
  }

  const positiveCount = results.filter(r => r.sentiment === "positive").length;
  const negativeCount = results.filter(r => r.sentiment === "negative").length;
  const neutralCount = results.filter(r => r.sentiment === "neutral").length;

  const averageSentiment = results.reduce((sum, r) => sum + r.sentimentScore, 0) / results.length;

  const marketTrend = positiveCount > negativeCount ? "good" : negativeCount > positiveCount ? "bad" : "neutral";

  return {
    averageSentiment: Math.round(averageSentiment),
    positiveCount,
    negativeCount,
    neutralCount,
    marketTrend,
  };
}
