 = 'app/ai-shield/dashboard/page.tsx'
 = Get-Content 
 = @(
'      <div class= grid grid-cols-1 lg:grid-cols-2 gap-4>',
'        {visibleInsightBlocks.map((block, index) => {',
'          const normalizedHeading = normalizeHeading(block.heading)',
'          return (',
'            <Card',
'              key={${block.heading ?? section}-}',
'              className={order border-purple-100 bg-white/80 shadow-sm }',
'            >',
'              {normalizedHeading && (',
'                <CardHeader class=pb-2>',
'                  <div class=text-xs font-semibold uppercase tracking-wide text-purple-600>',
'                    {renderInlineMarkdown(normalizedHeading)}',
'                  </div>',
'                </CardHeader>',
'              )}',
'              <CardContent class=text-sm text-gray-600 space-y-2>',
'                {block.paragraph && (',
'                  <p class=leading-relaxed>',
'                    {renderThreatItem(block.paragraph)}',
'                  </p>',
'                )}',
'                {block.items && (',
'                  <ul class=space-y-1.5>',
'                    {block.items.map((item, itemIndex) => (',
'                      <li key={${index}-} class=flex gap-2>',
'                        <span',
'                          class={mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 }',
'                        />',
'                        <span class=leading-relaxed>',
'                          {renderThreatItem(item)}',
'                        </span>',
'                      </li>',
'                    ))}',
'                  </ul>',
'                )}',
'              </CardContent>',
'            </Card>',
'          )',
'        })}',
'      </div>'
)
for ( = 1549;  -le 1583; ++) {
    [] = [ - 1549]
}
Set-Content  
