# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: draganddro.spec.js >> this is drag and drop methods
- Location: tests\draganddro.spec.js:28:6

# Error details

```
Error: locator.dragTo: SyntaxError: Failed to execute 'evaluate' on 'Document': The string '//div[@id="column-b" and .//header[text()="B"]' is not a valid XPath expression.
    at Object.queryAll (<anonymous>:6136:25)
    at InjectedScript._queryEngineAll (<anonymous>:6804:49)
    at InjectedScript.querySelectorAll (<anonymous>:6791:30)
    at eval (eval at evaluate (:303:30), <anonymous>:2:39)
    at UtilityScript.evaluate (<anonymous>:305:16)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
Call log:
  - waiting for locator('//div[@id="column-a"]')
    - locator resolved to <div id="column-a" class="column" draggable="true">…</div>
  - attempting move and down action
    2 × waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe vspace="0" hspace="0" width="728" height="90" tabindex="0" id="aswift_6" scrolling="no" name="aswift_6" frameborder="0" marginwidth="0" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!7" allow="attribution-reporting; run-ad-auction" data-google-query-id="CMKTrb6w65UDFStDeAAdPBIJdA" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
    - retrying move and down action
    - waiting 20ms
    - waiting for element to be visible and stable
    - element is visible and stable
    - scrolling into view if needed
    - done scrolling
    - <iframe vspace="0" hspace="0" width="728" height="90" tabindex="0" id="aswift_6" scrolling="no" name="aswift_6" frameborder="0" marginwidth="0" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!7" allow="attribution-reporting; run-ad-auction" data-google-query-id="CMKTrb6w65UDFStDeAAdPBIJdA" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  2 × retrying move and down action
      - waiting 100ms
      - waiting for element to be visible and stable
      - element is not stable
  - retrying move and down action
    - waiting 500ms
    - waiting for element to be visible and stable
    - element is visible and stable
    - scrolling into view if needed
    - done scrolling
    - performing move and down action
    - move and down action done
    - waiting for scheduled navigations to finish
    - navigations have finished
  - waiting for locator('//div[@id="column-b" and .//header[text()="B"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Project Management" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Project Management
  - banner [ref=e10]:
    - navigation "Main navigation" [ref=e11]:
      - link "SUT" [ref=e12] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e13]'
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button "Demos" [ref=e17] [cursor=pointer]
          - listitem [ref=e18]:
            - link "Tools" [ref=e19] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e20]:
            - link "Tips" [ref=e21] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e22]:
            - link "Test Cases" [ref=e23] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e24]:
            - link "API Testing" [ref=e25] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e26]:
            - link "About" [ref=e27] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e28] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e29]:
    - insertion [ref=e33]:
      - iframe [ref=e35]:
        - generic [active] [ref=f3e1]:
          - generic [ref=f3e7]:
            - generic [ref=f3e9]:
              - link "glasstec Düsseldorf" [ref=f3e12] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CtAN7KGNjarjpKN-C4dkPzeSY8QiwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlguSDmA6gAffxgPY9yAEBqQJmCD7WexuzPqgDAaoEqgJP0IqUSv3GhB6TN4EKATHzp8tikGD_BQeS6bztoQ2bd3Edsz1SrUE7ujNCn1hJTbWqf23BV9EAFOm5zhmzzY5ZXbmj_X1xjz9rMQH4ew8OyJNP8LwCmVkeA1M8qrgqkQQLqf-LwCXqYb4AyhcL9NYDgIHfIdWI8lpsms6DF1N4nFzlk2gdFH1F_SSsFrit_4_TH6_hsj-BHwilUZc6l-JcQESMGN-89kVlRD5xQrrGIOTznCu-X-RWfA-lRkJjDvF6E92lFcOr2IFwBgNfLT1LcVvTImvXe0jrdQ8Wb2uqiUjUllxI0LR7pgeqzJ1rGtHe_BQG_IhB-U8iSXuU-ao9pZ7W02g_P1eWWDSuWxwM5Q_YPJ5AaaXmUjvffNPIUIMDAbJyazo41-rRwAS9hNum4AXgBAOIBYTi6atZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYyc2rvrDrlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCOWvrb6w65UDFV9BOAUdTTImjvANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwkAAAAAQBbzQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQShwIAEQoqgftAWh3B94CMhGNOXWG_CJ7C7jrQliilEt3b-QNCLK2Ti1fhpZamEG6JwY5pIiBL6XEW1pTl_KYnl-2KjO7F4vSM2rnQS7hcmedTyqW9r_N9OXAMUoLF3aXjdjcwpiHXn9Jb9NCrOaPuyJuhJgCgYNJ-9cbUO7WMEEbicdy8ceQgcPuSqpT8ZkssCu1vEzMCa9DSjLWzugpa5W5p3gZOgiGSgvN1FlUyAD2kbZfI8xcjCkdba3vXeAxrUJcHdnrbZ8U4McXTz_M4QlHjsQ-5LQdZw77nlBsmQnUCUmjHsJPJY2nWNucIVJYTcwASLDlC2csab0ML8ofkc4UfWRjol_ZOghgB&sig=AOD64_1bsFg4r3dOjj5vmdabFUCfRFft3Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-BkKvgSeYcI4-WlirmUvgQ1XkjZr0tlG21aaxLSokdv8aFyPJwlEmEGhlSBkdr_4F0rsBXifaPN7DQmCzOqFyCQj3FuCxu-692oM2xifVqm28Hmef0R3s56Qmmx9gYWcu_6ZB2HKAmaKmAEgiq_TOBQLrfUEDVHH69sFO-orpGEmEWKuCpPSXpP6PJ3LVgLbRSumgIpN7wv5nQA4adcwncJbfXLkuiJEuvanJXV4aK6KGQC1CC9xkUCtrWPpTQxs3TDMzzvDNrHEL6W4QV8quzSHJWui6FdCSsFqDFc5GeOeawIPTo&dbm_d=AKAmf-ClZx5RjRwUqWyTr0CTssdpZ-bSrceEuqg0WfzNHn9qH3Y90yfxiHvsh__cAtbem1a7CxESJChHJOYMHqFE04AIqQPuJntyw-OH2dhYvAYu-H4f-8XULuGQ_W9XKFAAd7yPR0jfifKeZCAa2nPXT0ZKdRd4eU98mWaC6V3JvmidR60j8R4NbiomJykuODKA5RAxwR1pqhZYCSp-yUGjzUZRag3Meo3TaMzdl424d2hwXes0cSHAqaebwPZV2x5bhisExJJ22DIJFAVvdLfqeFMPxGeq9sltBJ-3l_T68GHrfoO6XnZYochjxul320jJtxAUjoSBt74nrheDXW37VBRkA8ZVpLMfZuKTA3ydugUs5EZUuUBfF3eFd9tbyaPPdfAM1EYbCqCHR8oICaIUw1SEcuYAg9B6RdIUnqc14uwkVgnoC7s&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIuJ2tvrDrlQMVX0E4BR1NMiaOEAEYASAAEgLsMfD_BwE
                - img "glasstec Düsseldorf" [ref=f3e13]
              - generic [ref=f3e14]:
                - generic "glasstec Düsseldorf" [ref=f3e16]:
                  - link "The future of glass" [ref=f3e17] [cursor=pointer]:
                    - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CtAN7KGNjarjpKN-C4dkPzeSY8QiwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlguSDmA6gAffxgPY9yAEBqQJmCD7WexuzPqgDAaoEqgJP0IqUSv3GhB6TN4EKATHzp8tikGD_BQeS6bztoQ2bd3Edsz1SrUE7ujNCn1hJTbWqf23BV9EAFOm5zhmzzY5ZXbmj_X1xjz9rMQH4ew8OyJNP8LwCmVkeA1M8qrgqkQQLqf-LwCXqYb4AyhcL9NYDgIHfIdWI8lpsms6DF1N4nFzlk2gdFH1F_SSsFrit_4_TH6_hsj-BHwilUZc6l-JcQESMGN-89kVlRD5xQrrGIOTznCu-X-RWfA-lRkJjDvF6E92lFcOr2IFwBgNfLT1LcVvTImvXe0jrdQ8Wb2uqiUjUllxI0LR7pgeqzJ1rGtHe_BQG_IhB-U8iSXuU-ao9pZ7W02g_P1eWWDSuWxwM5Q_YPJ5AaaXmUjvffNPIUIMDAbJyazo41-rRwAS9hNum4AXgBAOIBYTi6atZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYyc2rvrDrlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCOWvrb6w65UDFV9BOAUdTTImjvANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwkAAAAAQBbzQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQShwIAEQoqgftAWh3B94CMhGNOXWG_CJ7C7jrQliilEt3b-QNCLK2Ti1fhpZamEG6JwY5pIiBL6XEW1pTl_KYnl-2KjO7F4vSM2rnQS7hcmedTyqW9r_N9OXAMUoLF3aXjdjcwpiHXn9Jb9NCrOaPuyJuhJgCgYNJ-9cbUO7WMEEbicdy8ceQgcPuSqpT8ZkssCu1vEzMCa9DSjLWzugpa5W5p3gZOgiGSgvN1FlUyAD2kbZfI8xcjCkdba3vXeAxrUJcHdnrbZ8U4McXTz_M4QlHjsQ-5LQdZw77nlBsmQnUCUmjHsJPJY2nWNucIVJYTcwASLDlC2csab0ML8ofkc4UfWRjol_ZOghgB&sig=AOD64_1bsFg4r3dOjj5vmdabFUCfRFft3Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-BkKvgSeYcI4-WlirmUvgQ1XkjZr0tlG21aaxLSokdv8aFyPJwlEmEGhlSBkdr_4F0rsBXifaPN7DQmCzOqFyCQj3FuCxu-692oM2xifVqm28Hmef0R3s56Qmmx9gYWcu_6ZB2HKAmaKmAEgiq_TOBQLrfUEDVHH69sFO-orpGEmEWKuCpPSXpP6PJ3LVgLbRSumgIpN7wv5nQA4adcwncJbfXLkuiJEuvanJXV4aK6KGQC1CC9xkUCtrWPpTQxs3TDMzzvDNrHEL6W4QV8quzSHJWui6FdCSsFqDFc5GeOeawIPTo&dbm_d=AKAmf-ClZx5RjRwUqWyTr0CTssdpZ-bSrceEuqg0WfzNHn9qH3Y90yfxiHvsh__cAtbem1a7CxESJChHJOYMHqFE04AIqQPuJntyw-OH2dhYvAYu-H4f-8XULuGQ_W9XKFAAd7yPR0jfifKeZCAa2nPXT0ZKdRd4eU98mWaC6V3JvmidR60j8R4NbiomJykuODKA5RAxwR1pqhZYCSp-yUGjzUZRag3Meo3TaMzdl424d2hwXes0cSHAqaebwPZV2x5bhisExJJ22DIJFAVvdLfqeFMPxGeq9sltBJ-3l_T68GHrfoO6XnZYochjxul320jJtxAUjoSBt74nrheDXW37VBRkA8ZVpLMfZuKTA3ydugUs5EZUuUBfF3eFd9tbyaPPdfAM1EYbCqCHR8oICaIUw1SEcuYAg9B6RdIUnqc14uwkVgnoC7s&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIuJ2tvrDrlQMVX0E4BR1NMiaOEAEYASAAEgLsMfD_BwE
                - link "The entire glass industry in one place - exhibitors, trends and networking at glasstec." [ref=f3e20] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CtAN7KGNjarjpKN-C4dkPzeSY8QiwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlguSDmA6gAffxgPY9yAEBqQJmCD7WexuzPqgDAaoEqgJP0IqUSv3GhB6TN4EKATHzp8tikGD_BQeS6bztoQ2bd3Edsz1SrUE7ujNCn1hJTbWqf23BV9EAFOm5zhmzzY5ZXbmj_X1xjz9rMQH4ew8OyJNP8LwCmVkeA1M8qrgqkQQLqf-LwCXqYb4AyhcL9NYDgIHfIdWI8lpsms6DF1N4nFzlk2gdFH1F_SSsFrit_4_TH6_hsj-BHwilUZc6l-JcQESMGN-89kVlRD5xQrrGIOTznCu-X-RWfA-lRkJjDvF6E92lFcOr2IFwBgNfLT1LcVvTImvXe0jrdQ8Wb2uqiUjUllxI0LR7pgeqzJ1rGtHe_BQG_IhB-U8iSXuU-ao9pZ7W02g_P1eWWDSuWxwM5Q_YPJ5AaaXmUjvffNPIUIMDAbJyazo41-rRwAS9hNum4AXgBAOIBYTi6atZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYyc2rvrDrlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCOWvrb6w65UDFV9BOAUdTTImjvANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwkAAAAAQBbzQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQShwIAEQoqgftAWh3B94CMhGNOXWG_CJ7C7jrQliilEt3b-QNCLK2Ti1fhpZamEG6JwY5pIiBL6XEW1pTl_KYnl-2KjO7F4vSM2rnQS7hcmedTyqW9r_N9OXAMUoLF3aXjdjcwpiHXn9Jb9NCrOaPuyJuhJgCgYNJ-9cbUO7WMEEbicdy8ceQgcPuSqpT8ZkssCu1vEzMCa9DSjLWzugpa5W5p3gZOgiGSgvN1FlUyAD2kbZfI8xcjCkdba3vXeAxrUJcHdnrbZ8U4McXTz_M4QlHjsQ-5LQdZw77nlBsmQnUCUmjHsJPJY2nWNucIVJYTcwASLDlC2csab0ML8ofkc4UfWRjol_ZOghgB&sig=AOD64_1bsFg4r3dOjj5vmdabFUCfRFft3Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-BkKvgSeYcI4-WlirmUvgQ1XkjZr0tlG21aaxLSokdv8aFyPJwlEmEGhlSBkdr_4F0rsBXifaPN7DQmCzOqFyCQj3FuCxu-692oM2xifVqm28Hmef0R3s56Qmmx9gYWcu_6ZB2HKAmaKmAEgiq_TOBQLrfUEDVHH69sFO-orpGEmEWKuCpPSXpP6PJ3LVgLbRSumgIpN7wv5nQA4adcwncJbfXLkuiJEuvanJXV4aK6KGQC1CC9xkUCtrWPpTQxs3TDMzzvDNrHEL6W4QV8quzSHJWui6FdCSsFqDFc5GeOeawIPTo&dbm_d=AKAmf-ClZx5RjRwUqWyTr0CTssdpZ-bSrceEuqg0WfzNHn9qH3Y90yfxiHvsh__cAtbem1a7CxESJChHJOYMHqFE04AIqQPuJntyw-OH2dhYvAYu-H4f-8XULuGQ_W9XKFAAd7yPR0jfifKeZCAa2nPXT0ZKdRd4eU98mWaC6V3JvmidR60j8R4NbiomJykuODKA5RAxwR1pqhZYCSp-yUGjzUZRag3Meo3TaMzdl424d2hwXes0cSHAqaebwPZV2x5bhisExJJ22DIJFAVvdLfqeFMPxGeq9sltBJ-3l_T68GHrfoO6XnZYochjxul320jJtxAUjoSBt74nrheDXW37VBRkA8ZVpLMfZuKTA3ydugUs5EZUuUBfF3eFd9tbyaPPdfAM1EYbCqCHR8oICaIUw1SEcuYAg9B6RdIUnqc14uwkVgnoC7s&rf=1&nb=7&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIuJ2tvrDrlQMVX0E4BR1NMiaOEAEYASAAEgLsMfD_BwE
            - generic [ref=f3e22]:
              - generic "glasstec Düsseldorf" [ref=f3e23]:
                - link "glasstec Düsseldorf" [ref=f3e24] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CtAN7KGNjarjpKN-C4dkPzeSY8QiwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlguSDmA6gAffxgPY9yAEBqQJmCD7WexuzPqgDAaoEqgJP0IqUSv3GhB6TN4EKATHzp8tikGD_BQeS6bztoQ2bd3Edsz1SrUE7ujNCn1hJTbWqf23BV9EAFOm5zhmzzY5ZXbmj_X1xjz9rMQH4ew8OyJNP8LwCmVkeA1M8qrgqkQQLqf-LwCXqYb4AyhcL9NYDgIHfIdWI8lpsms6DF1N4nFzlk2gdFH1F_SSsFrit_4_TH6_hsj-BHwilUZc6l-JcQESMGN-89kVlRD5xQrrGIOTznCu-X-RWfA-lRkJjDvF6E92lFcOr2IFwBgNfLT1LcVvTImvXe0jrdQ8Wb2uqiUjUllxI0LR7pgeqzJ1rGtHe_BQG_IhB-U8iSXuU-ao9pZ7W02g_P1eWWDSuWxwM5Q_YPJ5AaaXmUjvffNPIUIMDAbJyazo41-rRwAS9hNum4AXgBAOIBYTi6atZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYyc2rvrDrlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCOWvrb6w65UDFV9BOAUdTTImjvANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwkAAAAAQBbzQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQShwIAEQoqgftAWh3B94CMhGNOXWG_CJ7C7jrQliilEt3b-QNCLK2Ti1fhpZamEG6JwY5pIiBL6XEW1pTl_KYnl-2KjO7F4vSM2rnQS7hcmedTyqW9r_N9OXAMUoLF3aXjdjcwpiHXn9Jb9NCrOaPuyJuhJgCgYNJ-9cbUO7WMEEbicdy8ceQgcPuSqpT8ZkssCu1vEzMCa9DSjLWzugpa5W5p3gZOgiGSgvN1FlUyAD2kbZfI8xcjCkdba3vXeAxrUJcHdnrbZ8U4McXTz_M4QlHjsQ-5LQdZw77nlBsmQnUCUmjHsJPJY2nWNucIVJYTcwASLDlC2csab0ML8ofkc4UfWRjol_ZOghgB&sig=AOD64_1bsFg4r3dOjj5vmdabFUCfRFft3Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-BkKvgSeYcI4-WlirmUvgQ1XkjZr0tlG21aaxLSokdv8aFyPJwlEmEGhlSBkdr_4F0rsBXifaPN7DQmCzOqFyCQj3FuCxu-692oM2xifVqm28Hmef0R3s56Qmmx9gYWcu_6ZB2HKAmaKmAEgiq_TOBQLrfUEDVHH69sFO-orpGEmEWKuCpPSXpP6PJ3LVgLbRSumgIpN7wv5nQA4adcwncJbfXLkuiJEuvanJXV4aK6KGQC1CC9xkUCtrWPpTQxs3TDMzzvDNrHEL6W4QV8quzSHJWui6FdCSsFqDFc5GeOeawIPTo&dbm_d=AKAmf-ClZx5RjRwUqWyTr0CTssdpZ-bSrceEuqg0WfzNHn9qH3Y90yfxiHvsh__cAtbem1a7CxESJChHJOYMHqFE04AIqQPuJntyw-OH2dhYvAYu-H4f-8XULuGQ_W9XKFAAd7yPR0jfifKeZCAa2nPXT0ZKdRd4eU98mWaC6V3JvmidR60j8R4NbiomJykuODKA5RAxwR1pqhZYCSp-yUGjzUZRag3Meo3TaMzdl424d2hwXes0cSHAqaebwPZV2x5bhisExJJ22DIJFAVvdLfqeFMPxGeq9sltBJ-3l_T68GHrfoO6XnZYochjxul320jJtxAUjoSBt74nrheDXW37VBRkA8ZVpLMfZuKTA3ydugUs5EZUuUBfF3eFd9tbyaPPdfAM1EYbCqCHR8oICaIUw1SEcuYAg9B6RdIUnqc14uwkVgnoC7s&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIuJ2tvrDrlQMVX0E4BR1NMiaOEAEYASAAEgLsMfD_BwE
              - link "Get Your Ticket" [ref=f3e28] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CtAN7KGNjarjpKN-C4dkPzeSY8QiwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlguSDmA6gAffxgPY9yAEBqQJmCD7WexuzPqgDAaoEqgJP0IqUSv3GhB6TN4EKATHzp8tikGD_BQeS6bztoQ2bd3Edsz1SrUE7ujNCn1hJTbWqf23BV9EAFOm5zhmzzY5ZXbmj_X1xjz9rMQH4ew8OyJNP8LwCmVkeA1M8qrgqkQQLqf-LwCXqYb4AyhcL9NYDgIHfIdWI8lpsms6DF1N4nFzlk2gdFH1F_SSsFrit_4_TH6_hsj-BHwilUZc6l-JcQESMGN-89kVlRD5xQrrGIOTznCu-X-RWfA-lRkJjDvF6E92lFcOr2IFwBgNfLT1LcVvTImvXe0jrdQ8Wb2uqiUjUllxI0LR7pgeqzJ1rGtHe_BQG_IhB-U8iSXuU-ao9pZ7W02g_P1eWWDSuWxwM5Q_YPJ5AaaXmUjvffNPIUIMDAbJyazo41-rRwAS9hNum4AXgBAOIBYTi6atZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYyc2rvrDrlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCOWvrb6w65UDFV9BOAUdTTImjvANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwkAAAAAQBbzQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQShwIAEQoqgftAWh3B94CMhGNOXWG_CJ7C7jrQliilEt3b-QNCLK2Ti1fhpZamEG6JwY5pIiBL6XEW1pTl_KYnl-2KjO7F4vSM2rnQS7hcmedTyqW9r_N9OXAMUoLF3aXjdjcwpiHXn9Jb9NCrOaPuyJuhJgCgYNJ-9cbUO7WMEEbicdy8ceQgcPuSqpT8ZkssCu1vEzMCa9DSjLWzugpa5W5p3gZOgiGSgvN1FlUyAD2kbZfI8xcjCkdba3vXeAxrUJcHdnrbZ8U4McXTz_M4QlHjsQ-5LQdZw77nlBsmQnUCUmjHsJPJY2nWNucIVJYTcwASLDlC2csab0ML8ofkc4UfWRjol_ZOghgB&sig=AOD64_1bsFg4r3dOjj5vmdabFUCfRFft3Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-BkKvgSeYcI4-WlirmUvgQ1XkjZr0tlG21aaxLSokdv8aFyPJwlEmEGhlSBkdr_4F0rsBXifaPN7DQmCzOqFyCQj3FuCxu-692oM2xifVqm28Hmef0R3s56Qmmx9gYWcu_6ZB2HKAmaKmAEgiq_TOBQLrfUEDVHH69sFO-orpGEmEWKuCpPSXpP6PJ3LVgLbRSumgIpN7wv5nQA4adcwncJbfXLkuiJEuvanJXV4aK6KGQC1CC9xkUCtrWPpTQxs3TDMzzvDNrHEL6W4QV8quzSHJWui6FdCSsFqDFc5GeOeawIPTo&dbm_d=AKAmf-ClZx5RjRwUqWyTr0CTssdpZ-bSrceEuqg0WfzNHn9qH3Y90yfxiHvsh__cAtbem1a7CxESJChHJOYMHqFE04AIqQPuJntyw-OH2dhYvAYu-H4f-8XULuGQ_W9XKFAAd7yPR0jfifKeZCAa2nPXT0ZKdRd4eU98mWaC6V3JvmidR60j8R4NbiomJykuODKA5RAxwR1pqhZYCSp-yUGjzUZRag3Meo3TaMzdl424d2hwXes0cSHAqaebwPZV2x5bhisExJJ22DIJFAVvdLfqeFMPxGeq9sltBJ-3l_T68GHrfoO6XnZYochjxul320jJtxAUjoSBt74nrheDXW37VBRkA8ZVpLMfZuKTA3ydugUs5EZUuUBfF3eFd9tbyaPPdfAM1EYbCqCHR8oICaIUw1SEcuYAg9B6RdIUnqc14uwkVgnoC7s&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIuJ2tvrDrlQMVX0E4BR1NMiaOEAEYASAAEgLsMfD_BwE
                - generic [ref=f3e32]:
                  - generic [ref=f3e33]: Get Your Ticket
                  - img [ref=f3e34]
          - img [ref=f3e39] [cursor=pointer]
          - button [ref=f3e41] [cursor=pointer]:
            - img [ref=f3e42]
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - generic [ref=e44]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e46]: Discover more
          - link "Development Tools" [ref=e47] [cursor=pointer]:
            - generic "Development Tools" [ref=e48]
            - img [ref=e50]
          - link "Training & Certification" [ref=e52] [cursor=pointer]:
            - generic "Training & Certification" [ref=e53]
            - img [ref=e55]
          - link "Software" [ref=e57] [cursor=pointer]:
            - generic "Software" [ref=e58]
            - img [ref=e60]
          - link "Educational Resources" [ref=e62] [cursor=pointer]:
            - generic "Educational Resources" [ref=e63]
            - img [ref=e65]
          - link "WebdriverIO Training" [ref=e67] [cursor=pointer]:
            - generic "WebdriverIO Training" [ref=e68]
            - img [ref=e70]
          - link "Automation practice website" [ref=e72] [cursor=pointer]:
            - generic "Automation practice website" [ref=e73]
            - img [ref=e75]
          - link "QA Career Coaching" [ref=e77] [cursor=pointer]:
            - generic "QA Career Coaching" [ref=e78]
            - img [ref=e80]
          - link "WebdriverIO Demos" [ref=e82] [cursor=pointer]:
            - generic "WebdriverIO Demos" [ref=e83]
            - img [ref=e85]
      - generic [ref=e89]:
        - navigation "breadcrumb mb-2" [ref=e90]:
          - list [ref=e91]:
            - listitem [ref=e92]:
              - link "Home" [ref=e93] [cursor=pointer]:
                - /url: /
            - listitem [ref=e94]: / Drag and Drop
        - heading "Drag and Drop page for Automation Testing Practice" [level=1] [ref=e95]
        - generic [ref=e97]: This is a drag-and-drop demo page. You can use it to practice automated tests using tools like Selenium, Playwright, Cypress, etc. The scenario here is to drag element A to element B and check if the element was really dragged. You can make assertions based on the letter (A or B) displayed in each box.
        - generic [ref=e99]:
          - generic:
            - generic [ref=e101]: A
            - generic [ref=e103]: B
      - insertion [ref=e105]:
        - generic [ref=e108]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e110]: Discover more
          - link "Open Source" [ref=e111] [cursor=pointer]:
            - generic "Open Source" [ref=e112]
            - img [ref=e114]
          - link "Web Browsers" [ref=e116] [cursor=pointer]:
            - generic "Web Browsers" [ref=e117]
            - img [ref=e119]
          - link "Standardized & Admissions Tests" [ref=e121] [cursor=pointer]:
            - generic "Standardized & Admissions Tests" [ref=e122]
            - img [ref=e124]
          - link "Factory Automation" [ref=e126] [cursor=pointer]:
            - generic "Factory Automation" [ref=e127]
            - img [ref=e129]
          - link "Programming" [ref=e131] [cursor=pointer]:
            - generic "Programming" [ref=e132]
            - img [ref=e134]
          - link "Primary & Secondary Schooling (K-12)" [ref=e136] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e137]
            - img [ref=e139]
          - link "Project Management" [ref=e141] [cursor=pointer]:
            - generic "Project Management" [ref=e142]
            - img [ref=e144]
          - link "IT & Technical Jobs" [ref=e146] [cursor=pointer]:
            - generic "IT & Technical Jobs" [ref=e147]
            - img [ref=e149]
  - contentinfo [ref=e151]:
    - generic [ref=e156]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e157]
      - paragraph [ref=e158]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e159] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e161] [cursor=pointer]
  - insertion [ref=e163]:
    - iframe [ref=e166]:
      - iframe [ref=f13e1]:
        - generic [active]:
          - generic [ref=f16e2]:
            - link "Advertisement" [ref=f16e4] [cursor=pointer]:
              - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjstUbPL1s24t7usEV65B5swO-FbJQXh060TudsScRGTcHzKEo3Yi_n56jTP-3_57HBav58aolct_zq6gv55oij1oy59gj5YQ34dJKUcgRr2lqyjFBi5ZLJKT52bGM-orrk4frG_Jj0HkC-KMUwpHjwB---JEV-KKcdZlJLtO1j-zzdM7KERohvH4m809wby0MPWT36hEcKOHIr2uege90tOgqZAJ9Qa9w-o3KnRhEx5h-3547tn0W1NJrS5IU6r7gUSUk8QRRpHc0FuU1KH6MhpShjuHqZXyN3fkOxP93IGVo_jXLNB35K91DYWCFBJjdVU_OxYnLVVdSlC9TWRF-wVNKo7CzIELU_sEC-_QtPR72Ywj6URsCxhREXicsSGYKYe74iQc3ss9FxLoz-lU0CIJdIzUy4Oml4r2Nbnl0e_d2O27S-EYmOgHz8arJ4O3k4rwaS0sdJTHT7eDxjhNW_u0L3j5MOvL-TmTjj-UwfxO2zcAzjJ4sesgmJiaVTkHRkhyoLZTon-FGCsJMdRruq7qjSMFSWrJR9SLzbzOUtZxRbQ8EduhDAae16R_ATR5_r9U2h0HMzyQAuOAhqgQipCNb7GrN3gyJN4N0H303ga2NWD4tzOHc5Gb8GTshNmdV-paDKUhFnkMx6ZWvzAy0XpiAsS8wzbqDhgX-RBAAl1AIegRsQx4bvGUb--mlTHtd1yo3lLHgpWhCyUzRFuH25HufW1eGdXS-MwYJvxPMEagxYjfWcSxF3UpdyfG9aRUBzZv-uyJDkXGGrnACbseXji3F2s7Xolz_pSZgw-iQ98d5bhQkrXeSrjURHcoKrMZHz67JSQW1LFIfvIBYztG4iHEJsUzb9gJ0ykqZBnefjJWGuszeqStW3K9T46QdYVr7rkYylKlCIFmtMrxt5jTTg0puA89xNpQQK5VQGl2Dtr_Qm1jk4uMsQu7_XGBQls773mkI0h3twaxYcHKa8Br_RWBSbjKp4RhFr2REP_2nePMJDPCYZRtJtrax8BIkdp8BTyIygm18ZPEVRllz3EiNPW4Vxdd-Nq2JTPfThSYCErDF-D4VJpUIN32ftftbZrKkSz9Pu7Y0tVhuNTHkIHmxx9i2b8FOrTeqfz9oyIlWML8BxPzICx9sVEnLqpx-n6ZFmJ1AD373NzyGjwmsX-WOJOLGnG92Z6CcMKNZCsx7ntQsiwbAznLPRz1hEZocg2sLQCE23XscXDCqHkCCA4Dzz-aRQ5JwwgrjpLFbI16zC2j3cfHoQCcp2vTEokmJfKiSj44_Cefde04AkCdQg7A3-NT-GjdksvUY8IkSEs1CJxrNrKsIYk-vzWEP-G3oTTnINQVzL1_hT1SDnM-eiesLvComr85eX_XgrgkzptLM_LaFxUxGotgsWkNV9W6jVk3EicJrQdTq9m0FjPZgoJJI9GN2BZoS54bNqJ0Uv3x42Drzw9fNfaF6mcHcP2hyvZ-ryagvy2C5IS8rJH2Jcn7AurkUz1Ka-f7g18lNxhWJG-1mYv6vvcf-kRdIZiZ_3nXc04Qjd44awJMJepUekryRAQbTOlmodnwEWHBiuPhHUNbp4ZgR50PtYJCnkQ00mZZ_tWGpVqhyv8v4JqKQqCEn4wNEVTv_MgjC-4DQ7lTI9J-7ZKbNDVBk-OnFkroJo7OfvO468CvuvxJKSUP1yVFZxXR6wHZnOG3SnuMqrh7jVJdOvPI3bHBQqnxFES-WZiz5to-DxYclTZTNiYy9wjAwhj6Gf1LFG1D-j72RoQkNexbtcZHEtUoTk13eRjCFBO8a9A9rLfC-jBBjGU-nlW8P2x294ntvFxxyqwpoebI1-fJCGVE-V7sxvy7iJ0NsZ1WBKAlHHV7&sai=AMfl-YTJJC_MPLzA1SGW_JZ4Ovy1Xl6zc9bVq6fmPL_jB0_1STX03nDEkWIkdkQK2RBNlz205oPPTcWrPNj1foWigOe0MLtPpc-EuGpj50PYrMVAAp1sXx_da5KJo4ZwEe9Sw1GYHN4t65P3_AUPzP85W0TP0Txa-y_iFW5ISY9PWfR0DZLu3AaHRvNSR6SR46-bgK6sgvMxedNJaQb4sRJZuF9aaFoaesRWeTYb9W5qwxItnuyS4LB-eNoeskXUt8BG4QoHwvRku8odIRK_l8WXpvN-6kQBYCQeyBDJrwCTk88kIKzIQRCt5cpqhZFCDMCoVXacUrwzrJmo8I3arkAMBDmB7BrFEeM7gbpn_ZeK1Kpf0gUXbAQ0oC4-LQ0BXyigjyPcRj9Myt3JQILaaVz5kd_V13NM4Bm-IZrOoqUdP0E28tb8gD9gFmOR9b87UuCQH7PRB208_hgD_X7Ttr-vm9x6jVge_AwHtxaVSZ0VNEN31_64sUcHgDy8l4H2wB1O9MtjfBwZCpRDH4VezIUlkT7GD2HFPTGn1Crc2Ji-GmI00TiSTRmgn7BKxzJxWfymBb9Ogw0V6LZx_O21K01qK5FfaZ8kjyH_c7PWL9SYzY_RMMB6zKOixAEaO9Es_iJKgm8AmCSss-ZUtcugGbPr-eE2nz81YbOkUIjCAoWq33lB-PZf7p9XuQgDhSerifAlfSyOPxdhq79RSDU40nNAWQGlvpol2RTCVd1ApI1F_mM-twbPdUgqmbStsU_JF_Wt6hws7rKeodvO6SSlh4PLmV6jxOl4P2TRWMV6HK6LWe6AaG9NRWrlMmUq4xJWDWvbPE3ZIVgjslVWKs0bryoAVRu7MQwfxLNLQIoBbRIB-tKir9S8vzXeXDC_zuDSh93kIDc-x4W6Bc0Jb-hKnY8jGlzcNaU-qscIyPgEmsVW&sig=Cg0ArKJSzFNOGSvUyUE7&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9kZWxsc3RvcmUuY29t&urlfix=1&adurl=https://t.6sc.co/img.gif%3Fevent%3Dclk%26mcid%3D315494%26cb%3D2786235171%26pid%3D451992368%26cid%3D35692126%26redirect%3Dhttps://www.dellstore.com/deals/laptop-deals.html%253Fgacd%253D16220998-35692126-5775970-451992368-260605995%2526dgc%253Dba%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D24010615587
              - img "Advertisement" [ref=f16e5]
            - generic [ref=f16e6]:
              - generic:
                - img [ref=f16e10] [cursor=pointer]
                - button [ref=f16e12] [cursor=pointer]:
                  - img [ref=f16e13]
          - generic:
            - generic:
              - img [ref=f16e21] [cursor=pointer]
              - img [ref=f16e23] [cursor=pointer]
  - generic [ref=e167]:
    - generic [ref=e168] [cursor=pointer]:
      - img [ref=e170]
      - link "Go to shopping options for Software" [ref=e172]: Software
    - button "Close shopping anchor" [ref=e173]
```