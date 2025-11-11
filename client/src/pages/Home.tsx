import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { AlertCircle, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [newsText, setNewsText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const analyzeMutation = trpc.sentiment.analyze.useMutation();
  const historyQuery = trpc.sentiment.history.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const handleAnalyze = async () => {
    if (!newsText.trim()) {
      alert("Por favor, insira uma notícia para analisar");
      return;
    }

    setIsLoading(true);
    try {
      await analyzeMutation.mutateAsync({ newsText });
      setNewsText("");
      // Refetch history
      await historyQuery.refetch();
    } catch (error) {
      console.error("Erro ao analisar notícia:", error);
      alert("Erro ao analisar a notícia. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Zap className="w-12 h-12 text-blue-600" />
            </div>
            <CardTitle className="text-2xl">{APP_TITLE}</CardTitle>
            <CardDescription>
              Analise notícias financeiras e preveja o estado do mercado
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Utilize inteligência artificial para analisar o sentimento de notícias financeiras brasileiras e receba previsões sobre se o mercado está indo bem ou mal.
            </p>
            <a href={getLoginUrl()}>
              <Button className="w-full" size="lg">
                Fazer Login
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{APP_TITLE}</h1>
          <p className="text-gray-600">
            Bem-vindo, <span className="font-semibold">{user?.name || "Usuário"}</span>! Analise notícias financeiras e preveja o estado do mercado.
          </p>
        </div>

        {/* Análise Card */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle>Analisar Notícia</CardTitle>
            <CardDescription>
              Cole uma manchete ou notícia financeira em português para análise de sentimento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Notícia ou Manchete
              </label>
              <Textarea
                placeholder="Ex: O Ibovespa sobe 2% com otimismo dos investidores..."
                value={newsText}
                onChange={(e) => setNewsText(e.target.value)}
                disabled={isLoading}
                className="min-h-32"
              />
              <p className="text-xs text-gray-500">
                {newsText.length} caracteres
              </p>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={isLoading || !newsText.trim()}
              size="lg"
              className="w-full"
            >
              {isLoading ? "Analisando..." : "Analisar Sentimento"}
            </Button>

            {/* Resultado da Análise */}
            {analyzeMutation.data && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Resultado da Análise</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sentimento */}
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <p className="text-xs text-gray-500 uppercase mb-1">Sentimento</p>
                    <div className="flex items-center gap-2">
                      {analyzeMutation.data.sentiment === "positive" ? (
                        <>
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="font-semibold text-green-600">Positivo</span>
                        </>
                      ) : analyzeMutation.data.sentiment === "negative" ? (
                        <>
                          <TrendingDown className="w-5 h-5 text-red-600" />
                          <span className="font-semibold text-red-600">Negativo</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-5 h-5 text-yellow-600" />
                          <span className="font-semibold text-yellow-600">Neutro</span>
                        </>
                      )}
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          analyzeMutation.data.sentiment === "positive"
                            ? "bg-green-600"
                            : analyzeMutation.data.sentiment === "negative"
                            ? "bg-red-600"
                            : "bg-yellow-600"
                        }`}
                        style={{
                          width: `${analyzeMutation.data.sentimentScore}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Score: {analyzeMutation.data.sentimentScore}%
                    </p>
                  </div>

                  {/* Previsão de Mercado */}
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <p className="text-xs text-gray-500 uppercase mb-1">Previsão de Mercado</p>
                    <div className="flex items-center gap-2">
                      {analyzeMutation.data.marketPrediction === "good" ? (
                        <>
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="font-semibold text-green-600">Mercado Bom</span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-5 h-5 text-red-600" />
                          <span className="font-semibold text-red-600">Mercado Ruim</span>
                        </>
                      )}
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          analyzeMutation.data.marketPrediction === "good"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                        style={{
                          width: `${analyzeMutation.data.marketConfidence}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Confiança: {analyzeMutation.data.marketConfidence}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            {analyzeMutation.error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                Erro ao analisar: {analyzeMutation.error.message}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Histórico */}
        {historyQuery.data && historyQuery.data.length > 0 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Histórico de Análises</CardTitle>
              <CardDescription>
                Suas últimas {historyQuery.data.length} análises
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {historyQuery.data.map((analysis) => (
                  <div
                    key={analysis.id}
                    className="p-3 bg-gray-50 rounded border border-gray-200 hover:bg-gray-100 transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 line-clamp-2">
                          {analysis.newsText}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(analysis.createdAt).toLocaleDateString("pt-BR", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {analysis.sentiment === "positive" ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : analysis.sentiment === "negative" ? (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-yellow-600" />
                        )}
                        <span className="text-xs font-semibold">
                          {analysis.marketPrediction === "good" ? "📈" : "📉"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
