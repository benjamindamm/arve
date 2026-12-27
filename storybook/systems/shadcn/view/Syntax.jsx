import { Fragment, memo } from 'react'
import { Highlight } from 'prism-react-renderer'

const theme = {
  plain: {},
  styles: [
    { types: ['keyword', 'operator', 'attr-name'], style: { color: '#713392' } },
    { types: ['function', 'tag', 'number', 'boolean', 'class-name'], style: { color: '#05569b' } },
    { types: ['string', 'attr-value', 'template-string'], style: { color: '#15604a' } },
    { types: ['comment'], style: { color: '#536170', fontStyle: 'italic' } },
  ],
}

export default memo(function Syntax({ code }) {
  return (
    <Highlight language="jsx" code={code} theme={theme}>
      {({ tokens, getTokenProps }) =>
        tokens.map((line, row) => (
          <Fragment key={row}>
            {row > 0 && '\n'}
            {line.map((token, col) => !token.empty && <span key={col} {...getTokenProps({ token })} />)}
          </Fragment>
        ))
      }
    </Highlight>
  )
})
