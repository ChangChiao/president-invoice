import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  blueList,
  greenList,
  orangeList,
} from '../../../../shared/domain/configs/mapColor';

@Component({
  selector: 'invoice-pantone',
  imports: [],
  template: `
    <div class="pantone">
      @for (group of pantoneList; track group) {
        <div class="pantone-group">
          <span class="global-body-md">{{ group.name }}</span>
          <ul class="color-list">
            @for (color of group.colorList; track color) {
              <li class="color-list-item" [style.backgroundColor]="color"></li>
            }
          </ul>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./pantone.component.scss'],
})
export class PantoneComponent {
  pantoneList = [
    { name: '民進黨', colorList: greenList },
    { name: '國民黨', colorList: blueList },
    { name: '親民黨', colorList: orangeList },
  ];
}
