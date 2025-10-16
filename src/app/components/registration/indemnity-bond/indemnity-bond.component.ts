import { Component, Input } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-indemnity-bond',
  templateUrl: './indemnity-bond.component.html',
  styleUrls: ['./indemnity-bond.component.scss']
})
export class IndemnityBondComponent {
  @Input() fullName:any;
  @Input() soName:any;
  @Input() address:any;
  @Input() registrationNo:any;
  @Input() relationOf:any;
  @Input() registrationType:any;
  yearRE:any=new Date().getFullYear();

  // convetToPDF() {
  //   let DATA: any = document.getElementById('indenminityBond');
  //   html2canvas(DATA).then((canvas) => {
  //     let fileWidth = 208;
  //     let fileHeight = (canvas.height * fileWidth) / canvas.width;
  //    // const FILEURI = canvas.toDataURL('image/png');
  //    const FILEURI = canvas.toDataURL('image/png', 0.5); 
  //     let PDF = new jsPDF('p', 'mm', 'a4');
  //     let position = 0;
  //     PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
  //     PDF.save('indenminity-bond'+'.pdf');
  //   });
  // }
  convertToPDF() {
    let DATA: any = document.getElementById('indenminityBond');
    html2canvas(DATA, { scale: 0.5 }).then((canvas) => {
      let fileWidth = 208;
      let fileHeight = (canvas.height * fileWidth) / canvas.width;
  
      // Compress image further
      const FILEURI = canvas.toDataURL('image/png', 0.3); // Reduced quality for smaller size
  
      // Create PDF with reduced resolution (72 DPI, default for jsPDF)
      let PDF = new jsPDF('p', 'mm', 'a4');
      let position = 0;
      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
      
      // Save PDF with custom name
      const fileName = 'indenminity-bond.pdf';
  
      // Check the file size
      const fileSizeInMB = this.getPDFSize(PDF);
  
      // If the file size exceeds 5MB, try reducing quality further
      if (fileSizeInMB > 5) {
        // Optionally, alert the user or retry with reduced quality
        alert('File size exceeds 5MB. Try again with lower quality.');
      } else {
        PDF.save(fileName);
      }
    });
  }
  
  // Function to check the size of the PDF
  getPDFSize(pdf: jsPDF): number {
    const pdfOutput = pdf.output('arraybuffer');
    const byteLength = pdfOutput.byteLength;
    const sizeInMB = byteLength / (1024 * 1024);
    return sizeInMB;
  }
  
  

}
