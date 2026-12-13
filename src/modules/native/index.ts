import {spacingComparisons} from './spacing-comparisons'
import {motionSpecimens} from './motion-specimens'
import {createRegistry} from '../registry'
import {colorSpecimens} from './color-specimens'
import {componentSpecimens} from './component-specimens'
import {externalExamples} from './external-examples'
import {layoutSpecimens} from './layout-specimens'
import {pagePresentations} from './page-presentations'
import {spacingSpecimens} from './spacing-specimens'
import {typographySpecimens} from './typography-specimens'
import {uiContracts} from './ui-contracts'

export const nativeModules = [colorSpecimens, typographySpecimens, spacingSpecimens, layoutSpecimens, componentSpecimens, uiContracts, externalExamples, pagePresentations, motionSpecimens, spacingComparisons] as const
export const arveRegistry = createRegistry(nativeModules)
