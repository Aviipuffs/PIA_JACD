import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectiaNgIfComponent } from './directia-ng-if.component';

describe('DirectiaNgIfComponent', () => {
  let component: DirectiaNgIfComponent;
  let fixture: ComponentFixture<DirectiaNgIfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DirectiaNgIfComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DirectiaNgIfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
