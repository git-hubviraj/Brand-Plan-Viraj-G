import PptxGenJS from 'pptxgenjs';

export const generatePPT = async (content: string, title: string = "Brand Plan") => {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  
  // Define theme colors
  const TEAL = '0D9488'; // teal-600
  const DARK = '1E293B'; // slate-800
  const LIGHT = 'F1F5F9'; // slate-100
  const ACCENT = '64748B'; // slate-500
  const TABLE_HEADER_BG = 'E2E8F0'; // slate-200
  
  // Master Slide Definition
  pptx.defineSlideMaster({
    title: 'MASTER_SLIDE',
    background: { color: 'FFFFFF' },
    objects: [
      { rect: { x: 0, y: 5.2, w: '100%', h: 0.45, fill: { color: LIGHT } } }, // Bottom bar
      { text: { text: 'PharmaStrategist AI - Confidential Draft', options: { x: 0.5, y: 5.3, w: '50%', h: 0.25, fontSize: 10, color: '94A3B8' } } },
      { slideNumber: { x: 9, y: 5.3, w: 1, h: 0.25, fontSize: 10, color: '94A3B8' } }
    ]
  });

  // Title Slide
  const slide = pptx.addSlide();
  slide.addText(title, { x: 1, y: 1.5, w: '80%', h: 1.5, fontSize: 44, bold: true, color: TEAL, align: 'left', fontFace: 'Arial' });
  slide.addText('Strategic Brand Plan', { x: 1, y: 2.8, w: '80%', h: 0.5, fontSize: 24, color: ACCENT, fontFace: 'Arial' });
  slide.addText(`Generated on ${new Date().toLocaleDateString()}`, { x: 1, y: 4, w: '80%', h: 0.5, fontSize: 14, color: '94A3B8', fontFace: 'Arial' });

  // Parsing Logic
  const lines = content.split('\n');
  let currentTitle = "Executive Overview";
  let currentBodyLines: string[] = [];
  
  const cleanMarkdownText = (text: string) => {
    return text.replace(/\*\*/g, '').replace(/__/g, '').trim();
  };

  const createSlide = () => {
     if (currentBodyLines.length === 0 && currentTitle === "Executive Overview") return;
     
     const sectionSlide = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
     sectionSlide.addText(currentTitle, { x: 0.5, y: 0.3, w: '90%', h: 0.6, fontSize: 28, bold: true, color: TEAL, fontFace: 'Arial', border: { pt: 0, color: TEAL, type: 'none', bottom: true } });
     
     // Detect Table: Look for separator line |---|
     const separatorIndex = currentBodyLines.findIndex(l => l.includes('|') && l.includes('---'));
     
     if (separatorIndex > 0 && currentBodyLines[separatorIndex-1].includes('|')) {
        // Table detected
        const tableStartIndex = separatorIndex - 1;
        let tableEndIndex = separatorIndex;
        
        // Find end of table
        for (let i = separatorIndex + 1; i < currentBodyLines.length; i++) {
             if (currentBodyLines[i].trim().startsWith('|') || currentBodyLines[i].includes('|')) {
                 tableEndIndex = i;
             } else {
                 break;
             }
        }

        // Render Pre-table text (if any)
        const preTableLines = currentBodyLines.slice(0, tableStartIndex).filter(l => l.trim().length > 0);
        let currentY = 1.2;
        
        if (preTableLines.length > 0) {
            const textBlock = preTableLines.map(line => {
                const clean = cleanMarkdownText(line);
                let bullet: boolean | { type: string } = false;
                if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) bullet = true;
                return { text: clean.replace(/^[-*]\s/, ''), options: { fontSize: 14, color: DARK, breakLine: true, bullet } };
            });
            sectionSlide.addText(textBlock, { x: 0.5, y: currentY, w: '90%', h: 1.0, valign: 'top', fontFace: 'Arial' });
            currentY += 1.2; // Move down for table
        }

        // Parse Table Rows
        const rawTableLines = currentBodyLines.slice(tableStartIndex, tableEndIndex + 1);
        const rows = [];
        
        // Helper to process cells
        const processCells = (line: string, isHeader: boolean) => {
            return line.split('|')
                .map(c => c.trim())
                .filter((c, i, arr) => {
                     // Filter out leading/trailing empty strings caused by | at start/end
                     if (i === 0 && c === '') return false;
                     if (i === arr.length - 1 && c === '') return false;
                     return true;
                })
                .map(t => ({ 
                    text: cleanMarkdownText(t), 
                    options: { 
                        bold: isHeader, 
                        fill: isHeader ? TABLE_HEADER_BG : undefined, 
                        color: DARK, 
                        fontFace: 'Arial', 
                        fontSize: isHeader ? 12 : 11,
                        valign: 'top'
                    } 
                }));
        };

        // Header
        const headers = processCells(rawTableLines[0], true);
        rows.push(headers);

        // Body
        for (let i = 2; i < rawTableLines.length; i++) { // Skip header and separator
            const cells = processCells(rawTableLines[i], false);
            if (cells.length > 0) rows.push(cells);
        }

        if (rows.length > 0) {
            sectionSlide.addTable(rows, { 
                x: 0.5, 
                y: currentY, 
                w: '90%', 
                colW: headers.map(() => 9.0 / Math.max(1, headers.length)), 
                border: { pt: 1, color: "CBD5E1" },
                autoPage: true,
                autoPageCharWeight: -1, // Adjust estimation
                autoPageLineWeight: -1
            });
        }

     } else {
         // Standard Text Slide
         const textItems: any[] = [];
         currentBodyLines.forEach(line => {
           const clean = line.trim();
           if (!clean) return;
           
           let indent = 0;
           let bullet: boolean | { type: string } = false;
           let textVal = clean;
           
           if (clean.startsWith('- ') || clean.startsWith('* ')) {
             bullet = true;
             textVal = clean.substring(2);
           } else if (clean.match(/^\d+\./)) {
             bullet = { type: 'number' };
             textVal = clean.replace(/^\d+\.\s*/, '');
           }
           
           if (line.startsWith('    ') || line.startsWith('\t')) {
             indent = 1;
           }

           textVal = cleanMarkdownText(textVal);

           textItems.push({
             text: textVal,
             options: { fontSize: 14, color: DARK, breakLine: true, bullet: bullet, indentLevel: indent, paraSpaceBefore: 6 }
           });
         });
         
         if (textItems.length > 0) {
            sectionSlide.addText(textItems, { x: 0.5, y: 1.2, w: '90%', h: '70%', valign: 'top', fontFace: 'Arial' });
         }
     }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // Header detection: # Title or ## Title
    const headerMatch = trimmed.match(/^(#{1,3})\s+(.+)/);
    
    if (headerMatch) {
      if (currentBodyLines.length > 0) {
        createSlide();
      }
      currentTitle = headerMatch[2];
      currentBodyLines = [];
    } else {
      currentBodyLines.push(line);
    }
  }
  
  if (currentBodyLines.length > 0) {
    createSlide();
  }

  await pptx.writeFile({ fileName: `${title.replace(/[^a-z0-9]/gi, '_')}_BrandPlan.pptx` });
};