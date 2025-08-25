import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BioMusic } from './bio-music';

describe('BioMusic', () => {
  let component: BioMusic;
  let fixture: ComponentFixture<BioMusic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BioMusic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BioMusic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
