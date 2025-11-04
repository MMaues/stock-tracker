import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
    selector: '[svgIcon]',
    standalone: true,
})
export class SvgIconDirective implements OnInit {
    @Input() svgIcon!: string;

    constructor(private el: ElementRef) { }

    ngOnInit() {
        if (!this.svgIcon) return;
        fetch(this.svgIcon)
            .then(res => res.text())
            .then(svg => (this.el.nativeElement.innerHTML = svg))
            .catch(err => console.error('Error loading SVG:', err));
    }
}
