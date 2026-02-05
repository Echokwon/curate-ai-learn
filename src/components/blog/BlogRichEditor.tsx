 import { useEditor, EditorContent } from '@tiptap/react';
 import StarterKit from '@tiptap/starter-kit';
 import Image from '@tiptap/extension-image';
 import Link from '@tiptap/extension-link';
 import Placeholder from '@tiptap/extension-placeholder';
 import Underline from '@tiptap/extension-underline';
 import TextAlign from '@tiptap/extension-text-align';
 import { useCallback, useEffect } from 'react';
 import { Button } from '@/components/ui/button';
 import { Separator } from '@/components/ui/separator';
 import { supabase } from '@/integrations/supabase/client';
 import { useToast } from '@/hooks/use-toast';
 import {
   Bold,
   Italic,
   Underline as UnderlineIcon,
   Strikethrough,
   Heading1,
   Heading2,
   Heading3,
   List,
   ListOrdered,
   Quote,
   Link as LinkIcon,
   Image as ImageIcon,
   AlignLeft,
   AlignCenter,
   AlignRight,
   Undo,
   Redo,
 } from 'lucide-react';
 
 interface BlogRichEditorProps {
   content: string;
   onChange: (content: string) => void;
   placeholder?: string;
 }
 
 export function BlogRichEditor({ content, onChange, placeholder = "본문을 입력하세요..." }: BlogRichEditorProps) {
   const { toast } = useToast();
 
   const editor = useEditor({
     extensions: [
       StarterKit.configure({
         heading: {
           levels: [1, 2, 3],
         },
       }),
       Image.configure({
         HTMLAttributes: {
           class: 'blog-image',
         },
       }),
       Link.configure({
         openOnClick: false,
         HTMLAttributes: {
           class: 'text-primary underline',
         },
       }),
       Placeholder.configure({
         placeholder,
       }),
       Underline,
       TextAlign.configure({
         types: ['heading', 'paragraph'],
       }),
     ],
     content,
     onUpdate: ({ editor }) => {
       onChange(editor.getHTML());
     },
     editorProps: {
       attributes: {
         class: 'prose prose-lg max-w-none min-h-[400px] focus:outline-none',
       },
       handlePaste: (view, event) => {
         const items = event.clipboardData?.items;
         if (!items) return false;
 
         for (const item of items) {
           if (item.type.startsWith('image/')) {
             event.preventDefault();
             const file = item.getAsFile();
             if (file) {
               handleImageUpload(file);
               return true;
             }
           }
         }
         return false;
       },
     },
   });
 
   useEffect(() => {
     if (editor && content !== editor.getHTML()) {
       editor.commands.setContent(content);
     }
   }, [content, editor]);
 
   const handleImageUpload = useCallback(async (file: File) => {
     if (!file.type.startsWith('image/')) {
       toast({ title: "이미지 파일만 업로드 가능합니다.", variant: "destructive" });
       return;
     }
 
     if (file.size > 5 * 1024 * 1024) {
       toast({ title: "파일 크기는 5MB 이하여야 합니다.", variant: "destructive" });
       return;
     }
 
     try {
       const fileExt = file.name.split('.').pop();
       const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
       const filePath = `content/${fileName}`;
 
       const { error: uploadError } = await supabase.storage
         .from('blog-images')
         .upload(filePath, file);
 
       if (uploadError) throw uploadError;
 
       const { data: { publicUrl } } = supabase.storage
         .from('blog-images')
         .getPublicUrl(filePath);
 
       editor?.chain().focus().setImage({ src: publicUrl }).run();
       toast({ title: "이미지가 업로드되었습니다." });
     } catch (error) {
       console.error('Image upload error:', error);
       toast({ title: "이미지 업로드 실패", variant: "destructive" });
     }
   }, [editor, toast]);
 
   const handleImageButtonClick = useCallback(() => {
     const input = document.createElement('input');
     input.type = 'file';
     input.accept = 'image/*';
     input.onchange = (e) => {
       const file = (e.target as HTMLInputElement).files?.[0];
       if (file) handleImageUpload(file);
     };
     input.click();
   }, [handleImageUpload]);
 
   const setLink = useCallback(() => {
     const previousUrl = editor?.getAttributes('link').href || '';
     const url = window.prompt('링크 URL을 입력하세요:', previousUrl);
 
     if (url === null) return;
 
     if (url === '') {
       editor?.chain().focus().extendMarkRange('link').unsetLink().run();
       return;
     }
 
     editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
   }, [editor]);
 
   if (!editor) return null;
 
   const ToolbarButton = ({ 
     onClick, 
     isActive = false, 
     children,
     title,
   }: { 
     onClick: () => void; 
     isActive?: boolean; 
     children: React.ReactNode;
     title?: string;
   }) => (
     <Button
       type="button"
       variant="ghost"
       size="sm"
       onClick={onClick}
       title={title}
       className={`h-8 w-8 p-0 ${isActive ? 'bg-muted text-primary' : ''}`}
     >
       {children}
     </Button>
   );
 
   return (
     <div className="border rounded-lg overflow-hidden bg-background">
       {/* Toolbar */}
       <div className="sticky top-0 z-10 bg-muted/50 backdrop-blur border-b p-2 flex flex-wrap gap-1 items-center">
         {/* Undo/Redo */}
         <ToolbarButton onClick={() => editor.chain().focus().undo().run()} title="실행 취소">
           <Undo className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton onClick={() => editor.chain().focus().redo().run()} title="다시 실행">
           <Redo className="h-4 w-4" />
         </ToolbarButton>
 
         <Separator orientation="vertical" className="h-6 mx-1" />
 
         {/* Headings */}
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
           isActive={editor.isActive('heading', { level: 1 })}
           title="제목 1"
         >
           <Heading1 className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
           isActive={editor.isActive('heading', { level: 2 })}
           title="제목 2"
         >
           <Heading2 className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
           isActive={editor.isActive('heading', { level: 3 })}
           title="제목 3"
         >
           <Heading3 className="h-4 w-4" />
         </ToolbarButton>
 
         <Separator orientation="vertical" className="h-6 mx-1" />
 
         {/* Text formatting */}
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleBold().run()}
           isActive={editor.isActive('bold')}
           title="굵게"
         >
           <Bold className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleItalic().run()}
           isActive={editor.isActive('italic')}
           title="기울임"
         >
           <Italic className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleUnderline().run()}
           isActive={editor.isActive('underline')}
           title="밑줄"
         >
           <UnderlineIcon className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleStrike().run()}
           isActive={editor.isActive('strike')}
           title="취소선"
         >
           <Strikethrough className="h-4 w-4" />
         </ToolbarButton>
 
         <Separator orientation="vertical" className="h-6 mx-1" />
 
         {/* Alignment */}
         <ToolbarButton
           onClick={() => editor.chain().focus().setTextAlign('left').run()}
           isActive={editor.isActive({ textAlign: 'left' })}
           title="왼쪽 정렬"
         >
           <AlignLeft className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().setTextAlign('center').run()}
           isActive={editor.isActive({ textAlign: 'center' })}
           title="가운데 정렬"
         >
           <AlignCenter className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().setTextAlign('right').run()}
           isActive={editor.isActive({ textAlign: 'right' })}
           title="오른쪽 정렬"
         >
           <AlignRight className="h-4 w-4" />
         </ToolbarButton>
 
         <Separator orientation="vertical" className="h-6 mx-1" />
 
         {/* Lists */}
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleBulletList().run()}
           isActive={editor.isActive('bulletList')}
           title="글머리 기호"
         >
           <List className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleOrderedList().run()}
           isActive={editor.isActive('orderedList')}
           title="번호 매기기"
         >
           <ListOrdered className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton
           onClick={() => editor.chain().focus().toggleBlockquote().run()}
           isActive={editor.isActive('blockquote')}
           title="인용문"
         >
           <Quote className="h-4 w-4" />
         </ToolbarButton>
 
         <Separator orientation="vertical" className="h-6 mx-1" />
 
         {/* Link & Image */}
         <ToolbarButton
           onClick={setLink}
           isActive={editor.isActive('link')}
           title="링크"
         >
           <LinkIcon className="h-4 w-4" />
         </ToolbarButton>
         <ToolbarButton onClick={handleImageButtonClick} title="이미지 업로드">
           <ImageIcon className="h-4 w-4" />
         </ToolbarButton>
       </div>
 
       {/* Editor Content */}
       <div className="p-6 md:p-10">
         <EditorContent editor={editor} />
       </div>
     </div>
   );
 }