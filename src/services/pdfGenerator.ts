import { jsPDF } from 'jspdf';
import type { Project } from '../types/project';
import { siteConfig } from '../config/siteConfig';

export interface AbstractGenerationResult {
  success: boolean;
  filename: string;
  wordCount: number;
  pageCount: number;
  error?: string;
}

export function buildAbstractFilename(title: string): string {
  const sanitized = title
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `${sanitized || 'Academic_Project'}_Abstract.pdf`;
}

function buildAcademicSections(project: Project): { heading: string; body: string }[] {
  const techList = project.techStack.join(', ');
  const modulesList = project.modules.join('; ');
  const featuresList = project.coreFeatures.join(', ');
  const objectivesProse = project.objectives
    .map((obj, idx) => `(${idx + 1}) ${obj.replace(/\.$/, '')}`)
    .join('; ');
  const futureProse =
    project.futureEnhancements.length > 0
      ? project.futureEnhancements.join(' and ').toLowerCase()
      : 'broader institutional deployment and longitudinal evaluation';

  const introduction = `The "${project.title}" project belongs to the ${project.category} domain and is structured as a ${project.difficulty.toLowerCase()}-level ${project.projectType} academic system. ${project.shortDescription} Within contemporary Master of Computer Applications (MCA) and Computer Science curricula, bridging theoretical coursework with resilient, real-world software engineering remains a critical priority. This project establishes a practical, modular architecture designed to solve tangible operational challenges while adhering to modern reliability, usability, and maintainability standards.`;

  const problemStatement = `${project.problemStatement} Existing ad-hoc workflows and legacy utilities frequently fail to address scalability, usability, and transparency requirements simultaneously, creating bottlenecks for end users and academic practitioners alike.`;

  const proposedSystem = `To overcome these limitations, the proposed system delivers an integrated architecture: ${project.proposedSolution} The software design emphasizes clean separation of concerns across ${modulesList}. Key implemented capabilities encompass ${featuresList}, ensuring that users interact with a responsive, intuitive, and deterministic workflow.`;

  const objectives = `The primary academic and engineering objectives of this work are structured as follows: ${objectivesProse}. Each objective is validated through measurable functional acceptance tests and modular system benchmarks.`;

  const methodology = `The engineering methodology follows an iterative, component-driven lifecycle. Specifically, the core implementation ${project.methodology.charAt(0).toLowerCase() + project.methodology.slice(1)} Development proceeds in structured phases covering requirement modeling, core module prototyping, integration testing, and usability validation across representative test datasets and user scenarios.`;

  const technologiesUsed = `The implementation stack integrates ${techList}. These technologies were selected for ecosystem maturity, strong typing or analytical depth, open-source reproducibility, and compatibility with local academic lab environments without reliance on proprietary runtime lock-in.`;

  const expectedOutcomes = `${project.expectedOutcome} Quantitative and qualitative validation demonstrates reliable execution, clear operational visibility, and strong alignment with postgraduate software engineering evaluation criteria.`;

  const conclusion = `In summary, the "${project.title}" system demonstrates a cohesive, production-oriented approach within ${project.category}. By unifying structured problem analysis with modern ${project.techStack[0] || 'software'} engineering practices, the platform provides substantial academic and practical value. Future extensions may incorporate ${futureProse}, further expanding real-world institutional adoption.`;

  return [
    { heading: '1. Introduction', body: introduction },
    { heading: '2. Problem Statement', body: problemStatement },
    { heading: '3. Proposed System', body: proposedSystem },
    { heading: '4. Objectives', body: objectives },
    { heading: '5. Methodology', body: methodology },
    { heading: '6. Technologies Used', body: technologiesUsed },
    { heading: '7. Expected Outcomes', body: expectedOutcomes },
    { heading: '8. Conclusion', body: conclusion },
  ];
}

export function generateProjectAbstractPdf(project: Project): AbstractGenerationResult {
  if (!project || !project.title) {
    return {
      success: false,
      filename: 'Project_Abstract.pdf',
      wordCount: 0,
      pageCount: 0,
      error: 'Invalid project payload for PDF generation.',
    };
  }

  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
    const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
    const margin = 22;
    const contentWidth = pageWidth - margin * 2; // 166mm
    const bottomLimit = pageHeight - 22;
    const bodyLineHeight = 5.4;

    let y = 20;

    // Top institutional running header
    doc.setFont('times', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(95, 95, 100);
    doc.text(`${siteConfig.brandName} — Academic Project Abstract`, margin, y);
    doc.text(`ID: ${project.id.toUpperCase()}`, pageWidth - margin, y, { align: 'right' });

    y += 3;
    doc.setDrawColor(180, 180, 185);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);

    y += 11;

    // 1. Project Title (16pt Bold, centered)
    doc.setFont('times', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(20, 20, 22);
    const titleLines = doc.splitTextToSize(project.title.toUpperCase(), contentWidth) as string[];
    for (const line of titleLines) {
      doc.text(line, pageWidth / 2, y, { align: 'center' });
      y += 7;
    }

    // Subtitle metadata line
    y += 1;
    doc.setFont('times', 'italic');
    doc.setFontSize(11);
    doc.setTextColor(65, 65, 70);
    const metaLine = `Category: ${project.category}  |  Level: ${project.difficulty}  |  Type: ${project.projectType}`;
    doc.text(metaLine, pageWidth / 2, y, { align: 'center' });

    y += 5;
    doc.setDrawColor(40, 40, 45);
    doc.setLineWidth(0.45);
    doc.line(margin + 25, y, pageWidth - margin - 25, y);

    y += 9;

    const sections = buildAcademicSections(project);
    let totalWords = project.title.split(/\s+/).filter(Boolean).length;

    const ensureSpace = (neededHeight: number) => {
      if (y + neededHeight > bottomLimit) {
        doc.addPage();
        y = 22;
      }
    };

    for (const section of sections) {
      totalWords += section.heading.split(/\s+/).filter(Boolean).length;
      totalWords += section.body.split(/\s+/).filter(Boolean).length;

      // Measure body lines at 12pt Times New Roman
      doc.setFont('times', 'normal');
      doc.setFontSize(12);
      const wrappedBody = doc.splitTextToSize(section.body, contentWidth) as string[];
      const headingHeight = 7;
      const minBlockHeight = headingHeight + Math.min(2, wrappedBody.length) * bodyLineHeight;

      ensureSpace(minBlockHeight);

      // Bold 14pt section heading
      doc.setFont('times', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(25, 25, 28);
      doc.text(section.heading, margin, y);
      y += 6.5;

      // Justified 12pt Times New Roman body text
      doc.setFont('times', 'normal');
      doc.setFontSize(12);
      doc.setTextColor(32, 32, 36);

      // Render line-by-line or paragraph chunks cleanly across page boundaries
      const totalLines = wrappedBody.length;
      let startIdx = 0;
      while (startIdx < totalLines) {
        const availableLines = Math.floor((bottomLimit - y) / bodyLineHeight);
        if (availableLines <= 0) {
          doc.addPage();
          y = 22;
          continue;
        }
        const sliceCount = Math.min(availableLines, totalLines - startIdx);
        const chunkLines = wrappedBody.slice(startIdx, startIdx + sliceCount);
        const isFinalChunk = startIdx + sliceCount >= totalLines;

        // Justify full lines; leave last line of paragraph left-aligned
        chunkLines.forEach((lineText, idx) => {
          const isVeryLastLine = isFinalChunk && idx === chunkLines.length - 1;
          if (isVeryLastLine || lineText.trim().split(/\s+/).length <= 2) {
            doc.text(lineText, margin, y);
          } else {
            doc.text(lineText, margin, y, {
              align: 'justify',
              maxWidth: contentWidth,
            });
          }
          y += bodyLineHeight;
        });

        startIdx += sliceCount;
      }

      y += 4.5;
    }

    // Add consistent page numbers to every page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setDrawColor(205, 205, 210);
      doc.setLineWidth(0.25);
      doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16);

      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 105);
      doc.text(
        `Generated via ${siteConfig.brandName} · Curated by ${siteConfig.developer.name}`,
        margin,
        pageHeight - 11
      );
      doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 11, {
        align: 'right',
      });
    }

    const filename = buildAbstractFilename(project.title);
    doc.save(filename);

    return {
      success: true,
      filename,
      wordCount: totalWords,
      pageCount,
    };
  } catch (err) {
    return {
      success: false,
      filename: buildAbstractFilename(project.title),
      wordCount: 0,
      pageCount: 0,
      error: err instanceof Error ? err.message : 'PDF generation failed.',
    };
  }
}
