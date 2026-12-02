import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadistiquesPage } from './estadistiques-page.component';

describe('EstadistiquesPage', () => {
  let component: EstadistiquesPage;
  let fixture: ComponentFixture<EstadistiquesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstadistiquesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EstadistiquesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
