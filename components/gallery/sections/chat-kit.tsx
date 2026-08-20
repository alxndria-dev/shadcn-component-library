import { DemoStack } from "@/components/gallery/demo-kit"
import type { ComponentDemo } from "@/components/gallery/types"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireProgress,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { FileTextIcon, HomeIcon, SettingsIcon, SparklesIcon, XIcon } from "lucide-react"

const chatKit: ComponentDemo[] = [
  {
    slug: "attachment",
    name: "Attachment",
    description: "File attachment card with upload/error states — from the chat UI kit.",
    render: () => (
      <DemoStack>
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
            <AttachmentDescription>2.4 MB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment state="error">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>failed-upload.zip</AttachmentTitle>
            <AttachmentDescription>Upload failed</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </DemoStack>
    ),
    code: `import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"

<Attachment>
  <AttachmentMedia><FileTextIcon /></AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
    <AttachmentDescription>2.4 MB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label="Remove"><XIcon /></AttachmentAction>
  </AttachmentActions>
</Attachment>`,
  },
  {
    slug: "bubble",
    name: "Bubble",
    description: "Chat message bubble, used inside Message — from the chat UI kit.",
    render: () => (
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>Hey, how&apos;s the launch prep going?</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>On track — shipping the gallery today.</BubbleContent>
          <BubbleReactions>🎉</BubbleReactions>
        </Bubble>
      </BubbleGroup>
    ),
    code: `import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"

<BubbleGroup>
  <Bubble variant="muted">
    <BubbleContent>Hey, how's the launch prep going?</BubbleContent>
  </Bubble>
  <Bubble align="end">
    <BubbleContent>On track — shipping the gallery today.</BubbleContent>
  </Bubble>
</BubbleGroup>`,
  },
  {
    slug: "message",
    name: "Message",
    description: "Avatar + content wrapper for a single chat turn — from the chat UI kit.",
    render: () => (
      <MessageGroup>
        <Message>
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Assistant</MessageHeader>
            <Bubble variant="muted">
              <BubbleContent>Here&apos;s the component gallery you asked for.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageGroup>
    ),
    code: `import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message"

<MessageGroup>
  <Message>
    <MessageAvatar><Avatar size="sm"><AvatarFallback>AI</AvatarFallback></Avatar></MessageAvatar>
    <MessageContent>
      <MessageHeader>Assistant</MessageHeader>
      <Bubble variant="muted"><BubbleContent>Here's the gallery.</BubbleContent></Bubble>
    </MessageContent>
  </Message>
</MessageGroup>`,
  },
  {
    slug: "message-scroller",
    name: "Message Scroller",
    description: "Auto-sticky scroll container for chat transcripts — from the chat UI kit.",
    render: () => (
      <MessageScrollerProvider>
        <MessageScroller className="h-40 w-64 rounded-md border border-border">
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-3 p-3">
              {Array.from({ length: 8 }, (_, i) => (
                <MessageScrollerItem key={i}>
                  <Bubble variant="muted">
                    <BubbleContent>Message {i + 1}</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    ),
    code: `import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"

<MessageScrollerProvider>
  <MessageScroller className="h-96">
    <MessageScrollerViewport>
      <MessageScrollerContent>
        {messages.map((m) => <MessageScrollerItem key={m.id}>...</MessageScrollerItem>)}
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>`,
  },
  {
    slug: "questionnaire",
    name: "Questionnaire",
    description: "Multi-step question flow with progress — from the chat UI kit.",
    render: () => (
      <Questionnaire className="w-72">
        <QuestionnaireProgress>Question 1 of 3</QuestionnaireProgress>
        <QuestionnaireItem name="role">
          <QuestionnaireTitle>What&apos;s your role?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="design">Design</QuestionnaireChoice>
            <QuestionnaireChoice value="engineering">Engineering</QuestionnaireChoice>
            <QuestionnaireChoice value="product">Product</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnaireNext />
        </QuestionnaireActions>
      </Questionnaire>
    ),
    code: `import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireItem, QuestionnaireNext, QuestionnaireProgress, QuestionnaireTitle } from "@/components/ui/questionnaire"

<Questionnaire>
  <QuestionnaireProgress>Question 1 of 3</QuestionnaireProgress>
  <QuestionnaireItem name="role">
    <QuestionnaireTitle>What's your role?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="design">Design</QuestionnaireChoice>
      <QuestionnaireChoice value="engineering">Engineering</QuestionnaireChoice>
    </QuestionnaireChoices>
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnaireNext />
  </QuestionnaireActions>
</Questionnaire>`,
  },
  {
    slug: "marker",
    name: "Marker",
    description: "Inline label, e.g. a timeline or transcript divider — from the chat UI kit.",
    render: () => (
      <DemoStack>
        <Marker>
          <MarkerIcon>
            <SparklesIcon />
          </MarkerIcon>
          <MarkerContent>Summary generated</MarkerContent>
        </Marker>
        <Marker variant="separator">
          <MarkerContent>Today</MarkerContent>
        </Marker>
      </DemoStack>
    ),
    code: `import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

<Marker>
  <MarkerIcon><SparklesIcon /></MarkerIcon>
  <MarkerContent>Summary generated</MarkerContent>
</Marker>
<Marker variant="separator">
  <MarkerContent>Today</MarkerContent>
</Marker>`,
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    description: "App shell navigation sidebar, paired with SidebarInset.",
    render: () => (
      <SidebarProvider className="h-72 min-h-0 w-full overflow-hidden rounded-md border border-border">
        <Sidebar collapsible="none">
          <SidebarHeader className="px-2 text-sm font-medium">Acme Inc</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <HomeIcon />
                      Home
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <SettingsIcon />
                      Settings
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="flex items-center justify-center text-sm text-muted-foreground">
          Main content
        </SidebarInset>
      </SidebarProvider>
    ),
    code: `import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"

<SidebarProvider>
  <Sidebar>
    <SidebarHeader>Acme Inc</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Platform</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive><HomeIcon />Home</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>Main content</SidebarInset>
</SidebarProvider>`,
  },
]

export { chatKit }
