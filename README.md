# Medical POC UI

A Next.js application for generating Medical Summary & Consensus Reports and Liability Reports.

## Features

- **Medical Summary & Consensus Report Generator** - Upload medical documents to generate comprehensive summaries
- **Liability Report Generator** - Upload documents to generate liability analysis reports
- Responsive design with Tailwind CSS
- File upload with drag & drop support
- Real-time processing status
- PDF download functionality

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (optional):
Create a `.env.local` file to override default URLs:
```
NEXT_PUBLIC_MEDICAL_WEBHOOK_URL=http://localhost:8000/medical/consensus/analyze
NEXT_PUBLIC_LIABILITY_WEBHOOK_URL=https://your-api-domain.com/liability-webhook
```

**Note**: The medical endpoint defaults to `http://localhost:8000/medical/consensus/analyze` if not specified.

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

### Webhook Endpoints

The application expects two webhook endpoints:

#### Medical Summary Endpoint
- **URL**: `http://localhost:8000/medical/consensus/analyze` (default)
- **Method**: POST
- **Content-Type**: multipart/form-data
- **Body**: FormData with 'file' field containing the PDF

#### Liability Report Webhook  
- **URL**: `NEXT_PUBLIC_LIABILITY_WEBHOOK_URL`
- **Method**: POST
- **Content-Type**: multipart/form-data
- **Body**: FormData with 'file' field containing the PDF

### Expected Response Format

Both webhooks should return JSON in this format:

```json
{
  "pdfUrl": "https://example.com/generated-report.pdf",
  "fileName": "generated-report.pdf"
}
```

- `pdfUrl`: Direct download URL for the generated PDF report
- `fileName`: Name of the generated file (optional, will use default if not provided)

## File Structure

```
app/
├── layout.tsx          # Root layout with Tailwind CSS
├── page.tsx           # Home page (redirects to /medical)
├── medical/
│   └── page.tsx       # Medical Summary & Consensus Report page
└── liability/
    └── page.tsx       # Liability Report Generator page

components/
├── TopNavTabs.tsx     # Navigation tabs component
├── UploadCard.tsx     # File upload component
├── ProcessingStatus.tsx # Loading state component
├── ReportReadyCard.tsx  # Success state with download
└── Toast.tsx          # Success/error notifications
```

## Usage

1. Navigate to the Medical or Liability page using the top navigation tabs
2. Upload a PDF file by dragging and dropping or clicking to browse
3. Wait for processing to complete
4. Download the generated report when ready

## Development

The application uses placeholder webhook URLs by default. To test with real endpoints:

1. Update the environment variables with your actual webhook URLs
2. Ensure your webhooks accept multipart/form-data and return the expected JSON format
3. Test the upload flow end-to-end
