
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
import { Loader2, Download, Upload } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "./ui/input";
import { useToast } from "@/hooks/use-toast";

const appointmentSchema = z.object({
  patientPreferences: z
    .string()
    .min(10, { message: "Please describe your preferred times in at least 10 characters." }),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const uploadSchema = z.object({
  form: z.any().refine((files) => files?.length === 1, "Form is required."),
});

type UploadFormValues = z.infer<typeof uploadSchema>;


export default function AppointmentForm() {
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const aiForm = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientPreferences: "",
    },
  });

  const uploadForm = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
  });


  async function onAiSubmit(values: AppointmentFormValues) {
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

  function onUploadSubmit(values: UploadFormValues) {
    console.log(values.form[0]);
    toast({
        title: "Form Uploaded",
        description: `Thank you for uploading the form: ${values.form[0].name}`,
    });
    uploadForm.reset();
  }

  return (
    <Tabs defaultValue="ai" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="ai">AI Suggestions</TabsTrigger>
        <TabsTrigger value="form">Download &amp; Upload Form</TabsTrigger>
      </TabsList>
      <TabsContent value="ai">
          <Form {...aiForm}>
            <form onSubmit={aiForm.handleSubmit(onAiSubmit)} className="space-y-6 pt-4">
              <FormField
                control={aiForm.control}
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
      </TabsContent>
      <TabsContent value="form">
        <div className="space-y-6 pt-4">
            <p className="text-sm text-muted-foreground">
                For your convenience, you can download our new patient form, fill it out at home, and upload it here to expedite your visit.
            </p>
            <Button variant="outline" className="w-full" asChild>
                <a href="/medisnap-patient-form.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Patient Form
                </a>
            </Button>
            
            <Form {...uploadForm}>
                <form onSubmit={uploadForm.handleSubmit(onUploadSubmit)} className="space-y-4">
                    <FormField
                        control={uploadForm.control}
                        name="form"
                        render={({ field: { onChange, value, ...rest } }) => (
                            <FormItem>
                                <FormLabel>Upload Completed Form</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="file" 
                                        accept=".pdf" 
                                        onChange={(e) => onChange(e.target.files)}
                                        {...rest}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Form
                    </Button>
                </form>
            </Form>

        </div>
      </TabsContent>
    </Tabs>
  );
}
