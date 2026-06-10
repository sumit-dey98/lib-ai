"use client";

import Image from "next/image";
import {useRef, type HTMLAttributes, type RefObject} from "react";
import {zodResolver} from "@hookform/resolvers/zod";
import {ImageIcon, Upload, X, type LucideIcon} from "lucide-react";
import {useForm} from "react-hook-form";
import {z} from "zod";

import {Button} from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {LoadingOverlay} from "@/components/ui/loading-overlay";
import {cn} from "@/lib/utils";

const MAX_PDF_SIZE = 50 * 1024 * 1024;
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const voiceValues = ["dave", "daniel", "chris", "rachel", "sarah"] as const;

const voiceGroups = [
  {
    label: "Male Voices",
    options: [
      {
        value: "dave",
        name: "Dave",
        description: "Warm, steady, and thoughtful.",
      },
      {
        value: "daniel",
        name: "Daniel",
        description: "Clear, polished, and confident.",
      },
      {
        value: "chris",
        name: "Chris",
        description: "Calm, conversational, and even.",
      },
    ],
  },
  {
    label: "Female Voices",
    options: [
      {
        value: "rachel",
        name: "Rachel",
        description: "Elegant, expressive, and bright.",
      },
      {
        value: "sarah",
        name: "Sarah",
        description: "Gentle, articulate, and refined.",
      },
    ],
  },
] as const;

const uploadBookSchema = z.object({
  pdfFile: z
    .instanceof(File, {message: "Please upload a PDF file."})
    .refine((file) => file.size <= MAX_PDF_SIZE, "PDF file must be 50MB or less.")
    .refine(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
      "Please upload a valid PDF file."
    ),
  coverImage: z
    .instanceof(File)
    .optional()
    .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, "Cover image must be 10MB or less.")
    .refine((file) => !file || file.type.startsWith("image/"), "Please upload a valid image file."),
  title: z.string().trim().min(1, "Title is required."),
  author: z.string().trim().min(1, "Author name is required."),
  voice: z.enum(voiceValues),
});

type UploadBookFormValues = z.infer<typeof uploadBookSchema>;

type FileDropzoneProps = HTMLAttributes<HTMLDivElement> & {
  icon: LucideIcon;
  title: string;
  hint: string;
  accept: string;
  file: File | undefined;
  uploadedIconSrc: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onFileSelect: (file: File | undefined) => void;
};

function FileDropzone({
                        icon: Icon,
                        title,
                        hint,
                        accept,
                        file,
                        uploadedIconSrc,
                        inputRef,
                        onFileSelect,
                        className,
                        ...props
                      }: FileDropzoneProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const droppedFile = event.dataTransfer.files?.[0];
        onFileSelect(droppedFile);
      }}
      className={cn(
        "upload-dropzone min-h-42.5 w-full border-dashed px-6 py-6",
        file && "upload-dropzone-uploaded",
        className
      )}
      {...props}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => onFileSelect(event.target.files?.[0])}
      />

      {file ? (
        <div className="flex w-full flex-col items-center gap-3 text-center">
          <div className="relative size-16 overflow-hidden rounded-full bg-white/70 p-3">
            <Image
              src={uploadedIconSrc}
              alt=""
              fill
              aria-hidden="true"
              className="object-contain p-3"
            />
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-(--text-primary)">
            <span className="max-w-[18rem] truncate">{file.name}</span>
            <button
              type="button"
              aria-label={`Remove ${title}`}
              className="upload-dropzone-remove"
              onClick={(event) => {
                event.stopPropagation();
                onFileSelect(undefined);
                if (inputRef.current) {
                  inputRef.current.value = "";
                }
              }}
            >
              <X className="size-3.5"/>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="rounded-full bg-(--accent-light) p-4 text-(--color-brand)">
            <Icon className="size-8"/>
          </div>
          <p className="upload-dropzone-text">{title}</p>
          <p className="upload-dropzone-hint">{hint}</p>
        </div>
      )}
    </div>
  );
}

function VoiceOption({
                       selected,
                       name,
                       description,
                       value,
                       onChange,
                       invalid,
                     }: {
  selected: boolean;
  name: string;
  description: string;
  value: (typeof voiceValues)[number];
  onChange: (value: (typeof voiceValues)[number]) => void;
  invalid?: boolean;
}) {
  return (
    <label
      className={cn(
        "voice-selector-option flex cursor-pointer flex-col items-start gap-2",
        invalid && "border-destructive",
        selected ? "voice-selector-option-selected" : "voice-selector-option-default"
      )}
    >
      <input
        type="radio"
        name="voice"
        value={value}
        checked={selected}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span className="font-serif text-lg font-semibold text-(--text-primary)">{name}</span>
      <span className="text-sm leading-5 text-(--text-secondary)">{description}</span>
    </label>
  );
}

const UploadBookForm = () => {
  const pdfInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<UploadBookFormValues>({
    resolver: zodResolver(uploadBookSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: "dave",
      pdfFile: undefined,
      coverImage: undefined,
    },
    mode: "onSubmit",
  });

  const onSubmit = async (values: UploadBookFormValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    console.log("Book upload payload", values);
  };

  return (
    <>
      {form.formState.isSubmitting ? <LoadingOverlay/> : null}

      <Form {...form}>
        <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="pdfFile"
            render={({field, fieldState}) => (
              <FormItem>
                <FormLabel className={cn("form-label", fieldState.invalid && "text-destructive")}>
                  PDF file upload
                </FormLabel>
                <FormControl>
                  <FileDropzone
                    icon={Upload}
                    title="Click to upload PDF"
                    hint="PDF file (max 50MB)"
                    accept=".pdf,application/pdf"
                    file={field.value}
                    uploadedIconSrc="/open-book.svg"
                    inputRef={pdfInputRef}
                    onFileSelect={(file) => field.onChange(file)}
                    className={fieldState.invalid ? "border-destructive/60" : ""}
                  />
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="coverImage"
            render={({field, fieldState}) => (
              <FormItem>
                <FormLabel className={cn("form-label", fieldState.invalid && "text-destructive")}>
                  Cover image upload
                </FormLabel>
                <FormControl>
                  <FileDropzone
                    icon={ImageIcon}
                    title="Click to upload cover image"
                    hint="Leave empty to auto-generate from PDF"
                    accept="image/*"
                    file={field.value}
                    uploadedIconSrc="/book-cover.svg"
                    inputRef={coverInputRef}
                    onFileSelect={(file) => field.onChange(file)}
                    className={fieldState.invalid ? "border-destructive/60" : ""}
                  />
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="title"
            render={({field, fieldState}) => (
              <FormItem>
                <FormLabel className={cn("form-label", fieldState.invalid && "text-destructive")}>
                  Title
                </FormLabel>
                <FormControl>
                  <input
                    {...field}
                    placeholder="ex: Rich Dad Poor Dad"
                    className={cn(
                      "form-input",
                      fieldState.invalid && "border border-destructive/60 ring-1 ring-destructive/30"
                    )}
                  />
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="author"
            render={({field, fieldState}) => (
              <FormItem>
                <FormLabel className={cn("form-label", fieldState.invalid && "text-destructive")}>
                  Author Name
                </FormLabel>
                <FormControl>
                  <input
                    {...field}
                    placeholder="ex: Robert Kiyosaki"
                    className={cn(
                      "form-input",
                      fieldState.invalid && "border border-destructive/60 ring-1 ring-destructive/30"
                    )}
                  />
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="voice"
            render={({field, fieldState}) => (
              <FormItem className="space-y-4">
                <FormLabel className={cn("form-label", fieldState.invalid && "text-destructive")}>
                  Choose Assistant Voice
                </FormLabel>
                <FormControl>
                  <div className="space-y-5">
                    {voiceGroups.map((group) => (
                      <div key={group.label} className="space-y-3">
                        <p
                          className={cn(
                            "text-sm font-semibold uppercase tracking-[0.18em]",
                            fieldState.invalid
                              ? "text-destructive"
                              : "text-(--text-secondary)"
                          )}
                        >
                          {group.label}
                        </p>
                        <div className="grid gap-3 md:grid-cols-3">
                          {group.options.map((option) => (
                            <VoiceOption
                              key={option.value}
                              selected={field.value === option.value}
                              name={option.name}
                              description={option.description}
                              value={option.value}
                              onChange={field.onChange}
                              invalid={fieldState.invalid}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />

          <Button type="submit" className="form-btn">
            Begin Synthesis
          </Button>
        </form>
      </Form>
    </>
  );
};

export default UploadBookForm;
