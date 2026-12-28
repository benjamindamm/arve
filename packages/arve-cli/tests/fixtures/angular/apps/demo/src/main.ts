import { Component } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { ApprovalButton } from '@firma/ui'

@Component({
  selector: 'demo-root',
  imports: [ApprovalButton],
  template: '<main><h1>Auftrag prüfen</h1><firma-approval /></main>',
})
class Demo {}
bootstrapApplication(Demo).catch((error) => console.error(error))
