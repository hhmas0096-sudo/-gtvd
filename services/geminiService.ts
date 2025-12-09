import { GoogleGenAI } from "@google/genai";
import { COMPANIES } from "../constants";

// Check if API key is available
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDeliveryRecommendation = async (userQuery: string): Promise<string> => {
  try {
    const context = `
      أنت مساعد ذكي لتطبيق "wasseLy" (وصلي)، وهو دليل لشركات التوصيل في سوريا.
      لديك البيانات التالية عن الشركات المتوفرة:
      ${JSON.stringify(COMPANIES)}
      
      المستخدم يسأل: "${userQuery}"
      
      قم بتحليل طلب المستخدم ورشح له الشركة أو الشركات الأفضل بناءً على:
      1. المدينة (إذا ذكرها).
      2. نوع الخدمة (طعام، شحن بضائع، طرود سريعة).
      3. السعر (إذا كان يهم المستخدم).
      
      اجعل إجابتك قصيرة، مفيدة، وباللغة العربية الطبيعية الودودة. لا تذكر بيانات JSON في الرد.
      إذا لم تجد شركة مناسبة تماماً، اقترح الأقرب.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: context,
    });

    return response.text || "لم أتمكن من الحصول على إجابة، يرجى المحاولة مرة أخرى.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي. يرجى التحقق من اتصال الإنترنت.";
  }
};