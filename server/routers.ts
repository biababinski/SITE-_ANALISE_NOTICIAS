import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  sentiment: router({
    analyze: protectedProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null && "newsText" in val) {
          const obj = val as Record<string, unknown>;
          if (typeof obj.newsText === "string") {
            return { newsText: obj.newsText };
          }
        }
        throw new Error("Invalid input");
      })
      .mutation(async ({ ctx, input }) => {
        const { analyzeSentiment } = await import("./sentiment");
        const { createSentimentAnalysis } = await import("./db");
        
        // Analyze sentiment
        const result = await analyzeSentiment(input.newsText);
        
        // Save to database
        await createSentimentAnalysis({
          userId: ctx.user.id,
          newsText: input.newsText,
          sentiment: result.sentiment,
          sentimentScore: result.sentimentScore,
          marketPrediction: result.marketPrediction,
          marketConfidence: result.marketConfidence,
        });
        
        return result;
      }),
    
    history: protectedProcedure
      .query(async ({ ctx }) => {
        const { getUserAnalyses } = await import("./db");
        return await getUserAnalyses(ctx.user.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
