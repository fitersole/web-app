/**
 * Copyright since 2025 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'mifosx-loader',
  imports: [TranslatePipe],
  template: `
    <div class="mifosx-loader-container">
      <img
        class="mifosx-loader-animation"
        src="assets/images/brand/solesolevaki-loader-dark.svg"
        [alt]="'labels.text.Loading' | translate"
      />
    </div>
  `,
  styles: [
    `
      .mifosx-loader-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        width: 100%;
        background-color: transparent;
      }

      .mifosx-loader-animation {
        width: 160px;
        height: 160px;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoaderComponent {}
