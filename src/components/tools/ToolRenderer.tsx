'use client';

import React from 'react';
import { WordCounter } from './WordCounter';
import { CaseConverter } from './CaseConverter';
import { SlugGenerator } from './SlugGenerator';
import { LoremIpsumGenerator } from './LoremIpsumGenerator';
import { TextDiffChecker } from './TextDiffChecker';
import { MarkdownEditor } from './MarkdownEditor';
import { LineSorter } from './LineSorter';
import { FindReplace } from './FindReplace';

import { JsonFormatter } from './JsonFormatter';
import { Base64Tool } from './Base64Tool';
import { UrlEncoderDecoder } from './UrlEncoderDecoder';
import { JwtDecoder } from './JwtDecoder';
import { UuidGenerator } from './UuidGenerator';
import { HashGenerator } from './HashGenerator';
import { BoxShadowGenerator } from './BoxShadowGenerator';
import { HtmlEntityTool } from './HtmlEntityTool';
import { ColorConverter } from './ColorConverter';

import { QrCodeGenerator } from './QrCodeGenerator';
import { ImageCompressor } from './ImageCompressor';
import { SvgToPngConverter } from './SvgToPngConverter';
import { PlaceholderGenerator } from './PlaceholderGenerator';
import { ImageToPdfConverter } from './ImageToPdfConverter';
import { WordToPdfConverter } from './WordToPdfConverter';
import { QrisGenerator } from './QrisGenerator';
import { UrlShortener } from './UrlShortener';

import { PercentageCalculator } from './PercentageCalculator';
import { AspectRatioCalculator } from './AspectRatioCalculator';
import { TimestampConverter } from './TimestampConverter';
import { UnitConverter } from './UnitConverter';
import { DateDiffCalculator } from './DateDiffCalculator';

import { PasswordGenerator } from './PasswordGenerator';
import { DeviceInspector } from './DeviceInspector';
import { SubnetCalculator } from './SubnetCalculator';
import { MetaTagGenerator } from './MetaTagGenerator';

import { BarcodeGenerator } from './BarcodeGenerator';
import { InvoiceGenerator } from './InvoiceGenerator';
import { DiscountCalculator } from './DiscountCalculator';
import { PdfMerger } from './PdfMerger';
import { WebpConverter } from './WebpConverter';
import { CssGradientGenerator } from './CssGradientGenerator';
import { JsonToCsvConverter } from './JsonToCsvConverter';
import { CronBuilder } from './CronBuilder';
import { ResumeBuilder } from './ResumeBuilder';
import { PdfToJpgConverter } from './PdfToJpgConverter';
import { CompressPdfTool } from './CompressPdfTool';
import { OrganizeRotatePdfTool } from './OrganizeRotatePdfTool';
import { WatermarkPdfTool } from './WatermarkPdfTool';
import { PdfPageNumbersTool } from './PdfPageNumbersTool';
import { SignPdfTool } from './SignPdfTool';

interface ToolRendererProps {
  slug: string;
}

export function ToolRenderer({ slug }: ToolRendererProps) {
  switch (slug) {
    case 'word-counter':
      return <WordCounter />;
    case 'case-converter':
      return <CaseConverter />;
    case 'slug-generator':
      return <SlugGenerator />;
    case 'lorem-ipsum':
      return <LoremIpsumGenerator />;
    case 'text-diff':
      return <TextDiffChecker />;
    case 'markdown-previewer':
      return <MarkdownEditor />;
    case 'line-sorter':
      return <LineSorter />;
    case 'find-replace':
      return <FindReplace />;

    case 'json-formatter':
      return <JsonFormatter />;
    case 'base64-tool':
      return <Base64Tool />;
    case 'url-encoder':
      return <UrlEncoderDecoder />;
    case 'jwt-decoder':
      return <JwtDecoder />;
    case 'uuid-generator':
      return <UuidGenerator />;
    case 'hash-generator':
      return <HashGenerator />;
    case 'css-box-shadow':
      return <BoxShadowGenerator />;
    case 'html-entity':
      return <HtmlEntityTool />;
    case 'color-converter':
      return <ColorConverter />;

    case 'qr-code-generator':
      return <QrCodeGenerator />;
    case 'image-compressor':
      return <ImageCompressor />;
    case 'image-to-pdf':
      return <ImageToPdfConverter />;
    case 'word-to-pdf':
      return <WordToPdfConverter />;
    case 'qris-generator':
      return <QrisGenerator />;
    case 'url-shortener':
      return <UrlShortener />;
    case 'svg-to-png':
      return <SvgToPngConverter />;
    case 'placeholder-generator':
      return <PlaceholderGenerator />;

    case 'percentage-calculator':
      return <PercentageCalculator />;
    case 'aspect-ratio':
      return <AspectRatioCalculator />;
    case 'timestamp-converter':
      return <TimestampConverter />;
    case 'unit-converter':
      return <UnitConverter />;
    case 'date-diff':
      return <DateDiffCalculator />;

    case 'password-generator':
      return <PasswordGenerator />;
    case 'device-inspector':
      return <DeviceInspector />;
    case 'subnet-calculator':
      return <SubnetCalculator />;
    case 'meta-tag-generator':
      return <MetaTagGenerator />;

    case 'barcode-generator':
      return <BarcodeGenerator />;
    case 'invoice-generator':
      return <InvoiceGenerator />;
    case 'discount-calculator':
      return <DiscountCalculator />;
    case 'pdf-merger':
      return <PdfMerger />;
    case 'webp-converter':
      return <WebpConverter />;
    case 'css-gradient':
      return <CssGradientGenerator />;
    case 'json-to-csv':
      return <JsonToCsvConverter />;
    case 'cron-builder':
      return <CronBuilder />;
    case 'resume-builder':
      return <ResumeBuilder />;
    case 'pdf-to-jpg':
      return <PdfToJpgConverter />;
    case 'compress-pdf':
      return <CompressPdfTool />;
    case 'organize-pdf':
      return <OrganizeRotatePdfTool />;
    case 'watermark-pdf':
      return <WatermarkPdfTool />;
    case 'pdf-page-numbers':
      return <PdfPageNumbersTool />;
    case 'sign-pdf':
      return <SignPdfTool />;

    default:
      return (
        <div className="p-8 text-center text-slate-500">
          This tool is currently under development.
        </div>
      );
  }
}

