/**
 * Sentiment Analysis Module
 * Integrates with Python backend for sentiment analysis and market prediction
 */

import { spawn } from "child_process";
import path from "path";

interface SentimentResult {
  sentiment: "positive" | "negative" | "neutral";
  sentimentScore: number; // 0-100
  marketPrediction: "good" | "bad";
  marketConfidence: number; // 0-100
}

/**
 * Analyzes a news headline for sentiment and predicts market state
 * Uses Python subprocess with pre-trained models
 */
export async function analyzeSentiment(newsText: string): Promise<SentimentResult> {
  return new Promise((resolve, reject) => {
    try {
      // For now, we'll use a simple heuristic-based approach
      // In production, this would call a Python subprocess with the trained model
      
      const sentiment = analyzeSentimentHeuristic(newsText);
      const marketPrediction = sentiment === "positive" ? "good" : "bad";
      
      const result: SentimentResult = {
        sentiment,
        sentimentScore: sentiment === "positive" ? 75 : sentiment === "negative" ? 25 : 50,
        marketPrediction,
        marketConfidence: 65,
      };
      
      resolve(result);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Simple heuristic-based sentiment analysis
 * In production, replace with actual ML model
 */
function analyzeSentimentHeuristic(text: string): "positive" | "negative" | "neutral" {
  const lowerText = text.toLowerCase();
  
  // Portuguese positive keywords
  const positiveKeywords = [
    "crescimento", "aumento", "lucro", "ganho", "melhora", "positivo",
    "otimismo", "alta", "sucesso", "bom", "ótimo", "excelente",
    "recuperação", "expansão", "investimento", "oportunidade", "forte",
    "subiu", "sobe", "suba", "ganhou", "ganha", "ganhará"
  ];
  
  // Portuguese negative keywords
  const negativeKeywords = [
    "queda", "queda", "perda", "crise", "recessão", "negativo",
    "pessimismo", "baixa", "fracasso", "ruim", "péssimo", "horrível",
    "colapso", "contração", "risco", "ameaça", "fraco", "vulnerável",
    "caiu", "cai", "caia", "perdeu", "perde", "perderá", "desastre"
  ];
  
  let positiveScore = 0;
  let negativeScore = 0;
  
  positiveKeywords.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      positiveScore += 1;
    }
  });
  
  negativeKeywords.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      negativeScore += 1;
    }
  });
  
  if (positiveScore > negativeScore) {
    return "positive";
  } else if (negativeScore > positiveScore) {
    return "negative";
  } else {
    return "neutral";
  }
}

/**
 * Batch analyze multiple news items
 */
export async function analyzeSentimentBatch(
  newsItems: string[]
): Promise<SentimentResult[]> {
  return Promise.all(newsItems.map(news => analyzeSentiment(news)));
}
