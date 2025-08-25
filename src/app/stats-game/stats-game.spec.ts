import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsGame } from './stats-game';

describe('StatsGame', () => {
  let component: StatsGame;
  let fixture: ComponentFixture<StatsGame>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StatsGame]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatsGame);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
