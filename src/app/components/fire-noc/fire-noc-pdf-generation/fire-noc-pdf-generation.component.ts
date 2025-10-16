import { Component, Input } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-fire-noc-pdf-generation',
  templateUrl: './fire-noc-pdf-generation.component.html',
  styleUrls: ['./fire-noc-pdf-generation.component.scss']
})
export class FireNocPdfGenerationComponent {
  @Input() isVisible: boolean = false; // Input to control visibility
  @Input() planGenId:any;
  @Input()letterDetails:any
  currentDate = new Date();
   convetToPDF() {
    console.log("currentdate------------->",this.letterDetails)
    //this.pdfConvert = true;
   // console.log("this is the pdf",this.pdfConvert)
      let DATA: any = document.getElementById('fireNocLetter');
      html2canvas(DATA).then((canvas) => {
        let fileWidth = 208;
        let fileHeight = (canvas.height * fileWidth) / canvas.width;
        const FILEURI = canvas.toDataURL('image/png');
        let PDF = new jsPDF('p', 'mm', 'a4');
        let position = 0;
        PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
        //PDF.save('dfs-provisional-certificate'+this.planGenId+'.pdf');
        PDF.save('dfs-provisional-certificate'+"112"+'.pdf');
      });
   //   this.pdfConvert = false;
    }
}
