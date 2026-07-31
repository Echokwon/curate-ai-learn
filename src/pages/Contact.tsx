import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Building2, 
  Users, 
  Briefcase,
  MessageSquare
} from "lucide-react";

const inquiryTypes = [
  { value: "education_individual", label: "개인 교육 문의", icon: GraduationCap },
  { value: "education_corporate", label: "기업/기관 교육 문의", icon: Building2 },
  { value: "consulting_personal", label: "개인 컨설팅 문의", icon: Users },
  { value: "consulting_organization", label: "조직 컨설팅 문의", icon: Briefcase },
  { value: "other", label: "기타 문의", icon: MessageSquare },
];

const formSchema = z.object({
  inquiryType: z.string().min(1, { message: "문의 유형을 선택해주세요" }),
  name: z.string().trim().min(1, { message: "이름을 입력해주세요" }).max(100, { message: "이름은 100자 이내로 입력해주세요" }),
  email: z.string().trim().email({ message: "올바른 이메일 주소를 입력해주세요" }).max(255, { message: "이메일은 255자 이내로 입력해주세요" }),
  phone: z.string().trim().max(20, { message: "연락처는 20자 이내로 입력해주세요" }).optional().or(z.literal("")),
  organization: z.string().trim().max(200, { message: "소속은 200자 이내로 입력해주세요" }).optional().or(z.literal("")),
  message: z.string().trim().min(10, { message: "문의 내용은 최소 10자 이상 입력해주세요" }).max(2000, { message: "문의 내용은 2000자 이내로 입력해주세요" }),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inquiryType: "",
      name: "",
      email: "",
      phone: "",
      organization: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("contact_inquiries")
        .insert({
          inquiry_type: data.inquiryType,
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          organization: data.organization || null,
          message: data.message,
        });

      if (error) throw error;

      toast.success("문의가 성공적으로 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.");
      form.reset();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("문의 접수 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground">
              교육 및 컨설팅에 관한 문의를 남겨주세요.
              <br />
              전문 상담사가 신속하게 답변드리겠습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  한국AI에듀센터는 여러분의 AI 학습과 성장을 함께합니다.
                  교육이나 컨설팅에 관해 궁금한 점이 있으시면 언제든지 문의해주세요.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <button
                      type="button"
                      className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      onClick={() => {
                        navigator.clipboard.writeText("kaeckwon@gmail.com");
                        toast.success("이메일이 복사되었습니다");
                      }}
                    >
                      kaeckwon@gmail.com
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <p className="text-muted-foreground">02-1234-5678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      서울특별시 강남구 테헤란로 123
                      <br />
                      울산AI 빌딩 5층
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-muted/50 rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-4">운영 시간</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">월 - 금</span>
                    <span className="text-foreground">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">토요일</span>
                    <span className="text-foreground">10:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">일요일</span>
                    <span className="text-foreground">휴무</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  문의하기
                </h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Inquiry Type */}
                    <FormField
                      control={form.control}
                      name="inquiryType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">
                            문의 유형 <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2"
                            >
                              {inquiryTypes.map((type) => {
                                const Icon = type.icon;
                                return (
                                  <label
                                    key={type.value}
                                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                                      field.value === type.value
                                        ? "border-primary bg-primary/5"
                                        : "border-border hover:border-primary/50"
                                    }`}
                                  >
                                    <RadioGroupItem value={type.value} className="sr-only" />
                                    <Icon className={`w-5 h-5 ${field.value === type.value ? "text-primary" : "text-muted-foreground"}`} />
                                    <span className={`font-medium ${field.value === type.value ? "text-primary" : "text-foreground"}`}>
                                      {type.label}
                                    </span>
                                  </label>
                                );
                              })}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Name & Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              이름 <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="홍길동" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              이메일 <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="example@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Phone & Organization */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>연락처</FormLabel>
                            <FormControl>
                              <Input placeholder="010-1234-5678" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="organization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>소속 (기업/기관명)</FormLabel>
                            <FormControl>
                              <Input placeholder="(주)회사명 또는 학교명" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Message */}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            문의 내용 <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="교육 또는 컨설팅에 관해 궁금한 점을 자유롭게 작성해주세요."
                              className="min-h-[150px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "접수 중..." : "문의 접수하기"}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      문의하신 내용은 영업일 기준 1~2일 이내에 답변드립니다.
                    </p>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
