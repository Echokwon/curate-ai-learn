import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageResize from 'tiptap-extension-resize-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Color from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import { Extension } from '@tiptap/react';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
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
  Code,
  Type,
  Palette,
  Highlighter,
  Space,
} from 'lucide-react';

// Custom FontSize extension
const FontSize = Extension.create({
  name: 'fontSize',
  addOptions() {
    return { types: ['textStyle'] };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: (element) => element.style.fontSize?.replace(/['"]+/g, '') || null,
            renderHTML: (attributes) => {
              if (!attributes.fontSize) return {};
              return { style: `font-size: ${attributes.fontSize}` };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setFontSize:
        (fontSize: string) =>
        ({ chain }: any) => {
          return chain().setMark('textStyle', { fontSize }).run();
        },
      unsetFontSize:
        () =>
        ({ chain }: any) => {
          return chain().setMark('textStyle', { fontSize: null }).removeEmptyTextStyle().run();
        },
    } as any;
  },
});

interface BlogRichEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const TEXT_COLORS = [
  '#000000', '#434343', '#666666', '#999999',
  '#E03131', '#E8590C', '#F59F00', '#2F9E44',
  '#1971C2', '#6741D9', '#C2255C', '#0C8599',
];

const BG_COLORS = [
  'transparent', '#FFF3BF', '#FFE8CC', '#FFD8D8',
  '#D3F9D8', '#D0EBFF', '#E5DBFF', '#FFD0EC',
  '#C3FAE8', '#EEBEFA', '#FFC9C9', '#B2F2BB',
];

const FONT_SIZES = [
  { label: '12', value: '12px' },
  { label: '14', value: '14px' },
  { label: '16', value: '16px' },
  { label: '18', value: '18px' },
  { label: '20', value: '20px' },
  { label: '24', value: '24px' },
  { label: '28', value: '28px' },
  { label: '32', value: '32px' },
  { label: '36', value: '36px' },
];

export function BlogRichEditor({ content, onChange, placeholder = "본문을 입력하세요..." }: BlogRichEditorProps) {
  const { toast } = useToast();
  const [paragraphSpacing, setParagraphSpacing] = useState<'compact' | 'normal' | 'wide'>('normal');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      ImageResize.configure({
        inline: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: 'text-primary underline' },
      }),
      Placeholder.configure({ placeholder }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      FontSize,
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
            if (file) { handleImageUpload(file); return true; }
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
      const { error: uploadError } = await supabase.storage.from('blog-images').upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('blog-images').getPublicUrl(filePath);
      (editor?.chain().focus() as any).setImage({ src: publicUrl }).run();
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

  const toggleSpacing = useCallback(() => {
    setParagraphSpacing((prev) => {
      if (prev === 'compact') return 'normal';
      if (prev === 'normal') return 'wide';
      return 'compact';
    });
  }, []);

  if (!editor) return null;

  const spacingClass =
    paragraphSpacing === 'compact'
      ? '[&_.ProseMirror_p]:mb-1 [&_.ProseMirror_p]:mt-1'
      : paragraphSpacing === 'wide'
        ? '[&_.ProseMirror_p]:mb-6 [&_.ProseMirror_p]:mt-6'
        : '[&_.ProseMirror_p]:mb-3 [&_.ProseMirror_p]:mt-3';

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

  const currentFontSize = editor.getAttributes('textStyle').fontSize || '';

  return (
    <div className={`border rounded-lg overflow-hidden bg-background ${spacingClass}`}>
      {/* Toolbar Row 1 */}
      <div className="sticky top-0 z-10 bg-muted/50 backdrop-blur border-b p-2 flex flex-wrap gap-1 items-center">
        <ToolbarButton onClick={() => editor.chain().focus().undo().run()} title="실행 취소">
          <Undo className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().redo().run()} title="다시 실행">
          <Redo className="h-4 w-4" />
        </ToolbarButton>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} isActive={editor.isActive('heading', { level: 1 })} title="제목 1">
          <Heading1 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })} title="제목 2">
          <Heading2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} isActive={editor.isActive('heading', { level: 3 })} title="제목 3">
          <Heading3 className="h-4 w-4" />
        </ToolbarButton>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <ToolbarButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="굵게">
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="기울임">
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="밑줄">
          <UnderlineIcon className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="취소선">
          <Strikethrough className="h-4 w-4" />
        </ToolbarButton>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="왼쪽 정렬">
          <AlignLeft className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="가운데 정렬">
          <AlignCenter className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('right').run()} isActive={editor.isActive({ textAlign: 'right' })} title="오른쪽 정렬">
          <AlignRight className="h-4 w-4" />
        </ToolbarButton>
      </div>

      {/* Toolbar Row 2 */}
      <div className="sticky top-[41px] z-10 bg-muted/50 backdrop-blur border-b p-2 flex flex-wrap gap-1 items-center">
        {/* Font Size */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 px-2 gap-1 text-xs" title="글자 크기">
              <Type className="h-4 w-4" />
              <span className="min-w-[24px]">{currentFontSize ? currentFontSize.replace('px', '') : '기본'}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="start">
            <div className="grid grid-cols-3 gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => { (editor.chain().focus() as any).unsetFontSize().run(); }}
              >
                기본
              </Button>
              {FONT_SIZES.map((fs) => (
                <Button
                  key={fs.value}
                  variant="ghost"
                  size="sm"
                  className={`h-7 text-xs ${currentFontSize === fs.value ? 'bg-muted text-primary' : ''}`}
                  onClick={() => { (editor.chain().focus() as any).setFontSize(fs.value).run(); }}
                >
                  {fs.label}
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Text Color */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 relative" title="글자색">
              <Palette className="h-4 w-4" />
              <span
                className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-4 rounded-full"
                style={{ backgroundColor: editor.getAttributes('textStyle').color || 'currentColor' }}
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="start">
            <div className="grid grid-cols-4 gap-1.5">
              {TEXT_COLORS.map((color) => (
                <button
                  key={color}
                  className="h-6 w-6 rounded border border-border hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  onClick={() => { editor.chain().focus().setColor(color).run(); }}
                  title={color}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full mt-1 h-7 text-xs"
              onClick={() => { editor.chain().focus().unsetColor().run(); }}
            >
              초기화
            </Button>
          </PopoverContent>
        </Popover>

        {/* Background Color */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" title="배경색">
              <Highlighter className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="start">
            <div className="grid grid-cols-4 gap-1.5">
              {BG_COLORS.map((color) => (
                <button
                  key={color}
                  className="h-6 w-6 rounded border border-border hover:scale-110 transition-transform"
                  style={{ backgroundColor: color === 'transparent' ? '#ffffff' : color }}
                  onClick={() => {
                    if (color === 'transparent') {
                      editor.chain().focus().unsetHighlight().run();
                    } else {
                      editor.chain().focus().toggleHighlight({ color }).run();
                    }
                  }}
                  title={color === 'transparent' ? '없음' : color}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <ToolbarButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="글머리 기호">
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="번호 매기기">
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="인용문">
          <Quote className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleCodeBlock().run()} isActive={editor.isActive('codeBlock')} title="코드 블록">
          <Code className="h-4 w-4" />
        </ToolbarButton>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Paragraph Spacing */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 px-2 gap-1 text-xs"
          onClick={toggleSpacing}
          title={`문단 간격: ${paragraphSpacing === 'compact' ? '좁게' : paragraphSpacing === 'wide' ? '넓게' : '보통'}`}
        >
          <Space className="h-4 w-4" />
          <span>{paragraphSpacing === 'compact' ? '좁게' : paragraphSpacing === 'wide' ? '넓게' : '보통'}</span>
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <ToolbarButton onClick={setLink} isActive={editor.isActive('link')} title="링크">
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

      {/* Editor styles */}
      <style>{`
        .ProseMirror {
          overflow: visible;
        }
        .ProseMirror::after {
          content: "";
          display: table;
          clear: both;
        }
        .ProseMirror img {
          cursor: pointer;
          max-width: 100%;
          height: auto;
        }
        .ProseMirror img.ProseMirror-selectednode {
          outline: 2px solid hsl(var(--primary));
          outline-offset: 2px;
        }
        .ProseMirror pre {
          background: hsl(var(--muted));
          border-radius: 0.5rem;
          padding: 1rem;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 0.875rem;
          overflow-x: auto;
          clear: both;
        }
        .ProseMirror pre code {
          color: inherit;
          background: none;
          padding: 0;
          font-size: inherit;
        }
        .ProseMirror mark {
          border-radius: 0.15em;
          padding: 0.1em 0.2em;
          box-decoration-break: clone;
        }
        .ProseMirror blockquote {
          clear: both;
        }
        .ProseMirror h1, .ProseMirror h2, .ProseMirror h3 {
          clear: both;
        }
        /* Mobile: disable float for inline images */
        @media (max-width: 768px) {
          .ProseMirror div[style*="float: left"],
          .ProseMirror div[style*="float: right"] {
            float: none !important;
            display: block !important;
            padding: 0 !important;
          }
          .ProseMirror div[style*="float: left"] div,
          .ProseMirror div[style*="float: right"] div {
            float: none !important;
            display: block !important;
            width: 100% !important;
            margin: 0.5rem auto !important;
            padding: 0 !important;
          }
          .ProseMirror div[style*="float: left"] img,
          .ProseMirror div[style*="float: right"] img {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
