import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VariblesPlantillaComponent } from './varibles-plantilla.component';

describe('VariblesPlantillaComponent', () => {
  let component: VariblesPlantillaComponent;
  let fixture: ComponentFixture<VariblesPlantillaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VariblesPlantillaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VariblesPlantillaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
