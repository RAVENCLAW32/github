"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAiSuggestions } from "@/app/actions";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const appointmentSchema = z.object({
  patientPreferences: z
    .string()
    .min(10, { message: "Please describe your preferred times in at least 10 characters." }),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function AppointmentForm() {
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientPreferences: "",
    },
  });

  async function onSubmit(values: AppointmentFormValues) {
    setIsLoading(true);
    setAiResponse(null);
    setAiError(null);

    const result = await getAiSuggestions(values);

    if (result.error) {
      setAiError(result.error);
    } else {
      setAiResponse(result.suggestedAppointmentTimes);
    }
    setIsLoading(false);
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="patientPreferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Patient Preferences</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'I am available on Monday afternoons or any time on Friday.'"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Describe your availability and preferences, and our AI will suggest the best slots for you.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Card className="bg-secondary/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Provider Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Dr. Sharma is generally available Mon, Wed, Fri (mornings & afternoons). Availability may vary.
              </p>
            </CardContent>
          </Card>
          
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Getting Suggestions...
              </>
            ) : (
              "Suggest Times with AI"
            )}
          </Button>
        </form>
      </Form>

      {(aiResponse || aiError) && (
        <div className="mt-6">
            <Card className={aiError ? "border-destructive" : ""}>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">
                        {aiError ? "An Error Occurred" : "Suggested Times"}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm whitespace-pre-wrap">
                        {aiError || aiResponse}
                    </p>
                </CardContent>
            </Card>
        </div>
      )}
    </>
  );
}
