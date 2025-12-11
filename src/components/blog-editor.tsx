'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Wand2, LoaderCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { summarizeArticle } from '@/ai/flows/article-auto-summary';
import type { Post } from '@/lib/definitions';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  content: z.string().min(50, {
    message: 'Content must be at least 50 characters.',
  }),
  summary: z.string().optional(),
});

type BlogEditorProps = {
  post?: Post;
};

export default function BlogEditor({ post }: BlogEditorProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: post?.title || '',
      content: post?.content.replace(/<[^>]+>/g, '') || '', // Stripping HTML for textarea
      summary: post?.summary || '',
    },
  });

  const { getValues, setValue } = form;

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const articleContent = getValues('content');

    if (!articleContent || articleContent.length < 50) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Article content must be at least 50 characters long to generate a summary.',
      });
      setIsGenerating(false);
      return;
    }

    try {
      const { summary } = await summarizeArticle({ articleContent });
      setValue('summary', summary);
      toast({
        title: 'Summary Generated',
        description: 'The AI-powered summary has been added.',
      });
    } catch (error) {
      console.error('Summary generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate summary. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // In a real app, you'd save this to a database.
    // Here, we'll just simulate a successful submission.
    console.log(values);
    setTimeout(() => {
      toast({
        title: post ? 'Post Updated!' : 'Post Created!',
        description: `Your post "${values.title}" has been saved.`,
      });
      setIsSubmitting(false);
      router.push('/blog');
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{post ? 'Edit Post' : 'Create New Post'}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your post title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write your article here..."
                      className="min-h-[300px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Summary</FormLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleGenerateSummary}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <LoaderCircle className="mr-2 size-4 animate-spin" />
                      ) : (
                        <Wand2 className="mr-2 size-4" />
                      )}
                      Generate with AI
                    </Button>
                  </div>
                  <FormControl>
                    <Textarea
                      placeholder="A short summary of your article."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    This summary will be shown on the blog listing page. You can write your own or generate one with AI from your content.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              )}
              {post ? 'Update Post' : 'Publish Post'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
