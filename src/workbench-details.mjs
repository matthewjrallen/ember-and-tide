// Additional editor decorations and less frequently visible workbench surfaces.
export function workbenchDetails(p, set) {
  const alpha = (color, opacity) => color + opacity;

  set(p.canvas, `
    editorCursor.background editorMultiCursor.primary.background editorMultiCursor.secondary.background
    editorOverviewRuler.background notebook.editorBackground multiDiffEditor.background
    peekViewEditorGutter.background walkThrough.embeddedEditorBackground welcomePage.background
  `);
  set(p.surface, `
    banner.background checkbox.disabled.background editorGroup.dropIntoPromptBackground
    keybindingTable.rowsBackground outputView.background outputViewStickyScroll.background
    radio.inactiveBackground scrollbar.background statusBarItem.offlineBackground
    terminalStickyScroll.background tree.tableOddRowsBackground
  `);
  set(p.chrome, `
    commandCenter.debuggingBackground keybindingTable.headerBackground multiDiffEditor.headerBackground
    peekViewEditorStickyScroll.background peekViewEditorStickyScrollGutter.background sideBarTitle.background
  `);
  set(p.raised, `
    agentFeedbackEditorWidget.background editorActionList.background editorCommentsWidget.replyInputBackground
    inlineEdit.gutterIndicator.background inlineEdit.gutterIndicator.secondaryBackground listFilterWidget.background
    gauge.background testing.peekHeaderBackground
  `);
  set(p.hover, `
    actionBar.toggledBackground activityBar.activeBackground agentStatusIndicator.background
    extensionButton.hoverBackground inputOption.hoverBackground notebook.cellStatusBarItemHoverBackground
    radio.inactiveHoverBackground statusBarItem.compactHoverBackground statusBarItem.offlineHoverBackground
    statusBarItem.remoteHoverBackground terminalStickyScrollHover.background welcomePage.progress.background
  `);
  set(p.selection, `
    checkbox.selectBackground editorActionList.focusBackground list.inactiveFocusBackground radio.activeBackground
    scmGraph.historyItemHoverDefaultLabelBackground
  `);
  set(p.border, `
    agentFeedbackEditorWidget.border agentSessionSelectedUnfocusedBadge.border aiCustomizationManagement.sashBorder
    button.separator editorGroupHeader.border extensionButton.separator multiDiffEditor.border
    panelTitle.border profiles.sashBorder settings.sashBorder sideBarActivityBarTop.border sideBarTitle.border
    sideBySideEditor.horizontalBorder sideBySideEditor.verticalBorder simpleFindWidget.sashBorder
    tab.lastPinnedBorder terminalStickyScroll.border tree.tableColumnsBorder
  `);
  set(p.controlBorder, `
    agentFeedbackInputWidget.border editorOverviewRuler.border extensionButton.border gauge.border list.inactiveFocusOutline
    panelInput.border radio.inactiveBorder searchEditor.textInputBorder
  `);
  set(alpha(p.accent, '28'), `
    editor.snippetTabstopHighlightBackground editor.symbolHighlightBackground notebook.symbolHighlightBackground
    panelSection.dropBackground terminal.hoverHighlightBackground
  `);
  set(alpha(p.accent, '18'), `
    editor.snippetFinalTabstopHighlightBackground editorGutter.itemBackground editorCommentsWidget.rangeBackground
  `);
  set(alpha(p.accent, '33'), `editorCommentsWidget.rangeActiveBackground`);
  set(alpha(p.line, 'b3'), `editor.inactiveLineHighlightBackground`);
  set(alpha(p.shadow, '66'), `listFilterWidget.shadow`);
  set(alpha(p.muted, '70'), `editorUnnecessaryCode.opacity`);
  set(alpha(p.text, 'cc'), `minimap.foregroundOpacity`);

  set(p.text, `
    activityBarTop.foreground banner.foreground chart.line charts.foreground editorActionList.focusForeground
    editorActionList.foreground editorBracketMatch.foreground editorGroup.dropIntoPromptForeground
    editor.inlineValuesForeground list.activeSelectionIconForeground list.focusForeground list.inactiveSelectionIconForeground
    radio.activeForeground radio.inactiveForeground scmGraph.historyItemHoverDefaultLabelForeground
    scmGraph.historyItemHoverLabelForeground statusBarItem.hoverForeground statusBarItem.offlineForeground
    statusBarItem.offlineHoverForeground statusBarItem.remoteHoverForeground surface.foreground tab.selectedForeground
    terminalSymbolIcon.argumentForeground terminalSymbolIcon.symbolText testing.coverCountBadgeForeground
    walkthrough.stepTitle.foreground
  `);
  set(p.muted, `
    chart.axis checkbox.disabled.foreground debugConsole.sourceForeground editor.foldPlaceholderForeground
    editor.placeholder.foreground editorGutter.foldingControlForeground editorLineNumber.dimmedForeground
    editorSuggestWidgetStatus.foreground git.blame.editorDecorationForeground list.deemphasizedForeground
    search.resultsInfoForeground terminal.initialHintForeground terminalSymbolIcon.inlineSuggestionForeground
  `);
  set(p.guide, `
    chart.guide charts.lines editorIndentGuide.background editorIndentGuide.background2 editorIndentGuide.background3
    editorIndentGuide.background4 editorIndentGuide.background5 editorIndentGuide.background6
  `);
  set(p.controlBorder, `
    editorIndentGuide.activeBackground editorIndentGuide.activeBackground2 editorIndentGuide.activeBackground3
    editorIndentGuide.activeBackground4 editorIndentGuide.activeBackground5 editorIndentGuide.activeBackground6
  `);
  set(p.link, `
    agentSessionReadIndicator.foreground banner.iconForeground editorGutter.itemGlyphForeground
    extensionIcon.verifiedForeground mcpIcon.starForeground notificationLink.foreground ports.iconRunningProcessForeground
    testing.runAction
  `);
  set(p.accent, `
    activityBar.dropBorder activityBarTop.dropBorder editorMultiCursor.primary.foreground
    gauge.foreground list.dropBetweenBackground notebookEditorOverviewRuler.runningCellForeground
    panel.dropBorder scmGraph.historyItemRefColor tab.activeModifiedBorder tab.dragAndDropBorder
    tab.selectedBorderTop welcomePage.progress.foreground
  `);
  set(p.focus, `
    agentSessionSelectedBadge.border diffEditor.moveActive.border editor.compositionBorder
    editorGroup.focusedEmptyBorder inlineEdit.tabWillAcceptModifiedBorder inlineEdit.tabWillAcceptOriginalBorder
    listFilterWidget.outline menubar.selectionBorder notebook.selectedCellBorder radio.activeBorder
    statusBar.focusBorder statusBarItem.focusBorder
  `);
  set(p.secondary, `
    editorMultiCursor.secondary.foreground editorLightBulbAi.foreground extensionIcon.preReleaseForeground
    terminalSymbolIcon.tagForeground
  `);
  set(alpha(p.accent, '88'), `
    editor.snippetTabstopHighlightBorder editor.snippetFinalTabstopHighlightBorder
    tab.hoverBorder tab.inactiveModifiedBorder minimap.selectionHighlight
  `);
  set(alpha(p.accent, '55'), `
    editor.rangeHighlightBorder editor.selectionHighlightBorder editor.symbolHighlightBorder
    editor.wordHighlightBorder editor.wordHighlightStrongBorder editor.wordHighlightTextBorder
    editorOverviewRuler.rangeHighlightForeground editorOverviewRuler.wordHighlightTextForeground
    minimap.selectionOccurrenceHighlight tab.unfocusedActiveModifiedBorder tab.unfocusedInactiveModifiedBorder
  `);
  set(alpha(p.accent, '33'), `tab.unfocusedHoverBorder`);
  // The top accent is the active tab indicator. These lower edges stay quiet.
  set('#00000000', `tab.activeBorder tab.unfocusedActiveBorder editorUnnecessaryCode.border`);

  set(p.action, `extensionBadge.remoteBackground panelTitleBadge.background profileBadge.background
    agentsUpdateButton.downloadedBackground inlineEdit.gutterIndicator.primaryBackground
  `);
  set(p.onAction, `extensionBadge.remoteForeground panelTitleBadge.foreground profileBadge.foreground
    statusBarItem.prominentHoverForeground inlineEdit.gutterIndicator.primaryForeground
  `);
  set(p.focus, `inlineEdit.gutterIndicator.primaryBorder`);
  set(p.controlBorder, `inlineEdit.gutterIndicator.secondaryBorder diffEditor.move.border`);
  set(p.text, `inlineEdit.gutterIndicator.secondaryForeground`);
  set(p.selection, `agentsUpdateButton.downloadingBackground`);

  set(p.find, `list.filterMatchBackground`);
  set(p.findOutline, `editor.findRangeHighlightBorder list.filterMatchBorder peekViewEditor.matchHighlightBorder terminal.findMatchHighlightBorder`);
  set(p.warning, `
    activityWarningBadge.foreground agentsMobileDiff.modifiedForeground charts.yellow commentsView.unresolvedIcon
    debugIcon.breakpointCurrentStackframeForeground editorCommentsWidget.unresolvedBorder editorGutter.commentUnresolvedGlyphForeground
    editorOverviewRuler.commentUnresolvedForeground editorOverviewRuler.commonContentForeground editorUnicodeHighlight.border gauge.warningForeground
    mergeEditor.conflict.unhandled.minimapOverViewRuler testing.iconQueued.retired
  `);
  set(p.warningSurface, `activityWarningBadge.background editor.inlineValuesBackground gauge.warningBackground statusBarItem.warningHoverBackground`);
  set(p.text, `statusBarItem.warningHoverForeground statusBarItem.errorHoverForeground`);
  set(p.error, `
    activityErrorBadge.foreground agentsMobileDiff.deletedForeground charts.red debugTokenExpression.error
    gauge.errorForeground inlineEdit.originalBorder list.invalidItemForeground listFilterWidget.noMatchesOutline
    scmGraph.historyItemHoverDeletionsForeground testing.iconErrored.retired testing.iconFailed.retired
  `);
  set(p.errorSurface, `activityErrorBadge.background gauge.errorBackground statusBarItem.errorHoverBackground`);
  set(p.info, `
    charts.blue editorCommentsWidget.resolvedBorder editorGutter.commentDraftGlyphForeground editorGutter.commentGlyphForeground
    editorGutter.commentRangeForeground editorOverviewRuler.commentDraftForeground editorOverviewRuler.commentForeground
    minimap.infoHighlight scmGraph.historyItemRemoteRefColor testing.peekBorder
  `);
  set(p.success, `
    agentsMobileDiff.addedForeground charts.green commentsView.resolvedIcon debugIcon.restartForeground
    inlineEdit.gutterIndicator.successfulBorder inlineEdit.gutterIndicator.successfulForeground inlineEdit.modifiedBorder
    mergeEditor.conflict.handled.minimapOverViewRuler scmGraph.historyItemHoverAdditionsForeground
    testing.iconPassed.retired terminalSymbolIcon.pullRequestDoneForeground
  `);
  set(p.muted, `testing.iconSkipped.retired testing.iconUnset.retired scmGraph.historyItemBaseRefColor`);
  set(alpha(p.error, '28'), `
    editorError.background editorGutter.deletedSecondaryBackground editorOverviewRuler.incomingContentForeground
    editorOverviewRuler.inlineChatRemoved inlineEdit.originalBackground inlineEdit.originalChangedLineBackground
    mergeEditor.conflict.input2.background testing.uncoveredBranchBackground testing.uncoveredGutterBackground
  `);
  set(alpha(p.success, '28'), `
    editorGutter.addedSecondaryBackground editorMinimap.inlineChatInserted editorOverviewRuler.currentContentForeground
    editorOverviewRuler.inlineChatInserted inlineEdit.modifiedBackground inlineEdit.modifiedChangedLineBackground
    mergeEditor.conflict.input1.background minimap.chatEditHighlight testing.coveredGutterBackground
  `);
  set(alpha(p.error, '49'), `inlineEdit.originalChangedTextBackground`);
  set(alpha(p.success, '49'), `inlineEdit.modifiedChangedTextBackground`);
  set(p.added, `inlineEdit.gutterIndicator.successfulBackground testing.coverCountBadgeBackground`);
  set(alpha(p.warning, '22'), `editorWarning.background editorGutter.modifiedSecondaryBackground editorUnicodeHighlight.background`);
  set(alpha(p.info, '22'), `editorInfo.background`);
  set(alpha(p.error, '90'), `editorError.border`);
  set(alpha(p.warning, '90'), `editorWarning.border`);
  set(alpha(p.info, '90'), `editorInfo.border editorHint.border`);
  set(alpha(p.muted, '19'), `editorGhostText.background`);
  set(alpha(p.muted, '45'), `editorGhostText.border`);

  set(p.syntax.call, `
    debugIcon.breakpointStackframeForeground debugIcon.pauseForeground debugIcon.stepBackForeground
    debugIcon.stepIntoForeground debugIcon.stepOutForeground debugIcon.stepOverForeground
    symbolIcon.constructorForeground terminalSymbolIcon.aliasForeground terminalSymbolIcon.methodForeground
  `);
  set(p.syntax.constant, `
    charts.purple extensionIcon.sponsorForeground symbolIcon.enumeratorForeground symbolIcon.eventForeground
    symbolIcon.nullForeground terminalSymbolIcon.branchForeground terminalSymbolIcon.pullRequestForeground
  `);
  set(p.syntax.type, `charts.orange debugTokenExpression.type terminalSymbolIcon.folderForeground terminalSymbolIcon.symbolicLinkFolderForeground`);
  set(p.syntax.property, `symbolIcon.keyForeground terminalSymbolIcon.optionForeground terminalSymbolIcon.flagForeground`);
  set(p.syntax.string, `symbolIcon.textForeground terminalSymbolIcon.optionValueForeground`);
  set(p.syntax.number, `symbolIcon.unitForeground terminalSymbolIcon.commitForeground`);
  set(p.syntax.tag, `symbolIcon.colorForeground`);
  set(p.syntax.namespace, `symbolIcon.arrayForeground symbolIcon.objectForeground terminalSymbolIcon.remoteForeground terminalSymbolIcon.stashForeground`);
  set(p.syntax.attribute, `extensionIcon.privateForeground symbolIcon.snippetForeground terminalSymbolIcon.symbolicLinkFileForeground`);
  set(p.syntax.variable, `symbolIcon.fileForeground symbolIcon.folderForeground terminalSymbolIcon.fileForeground`);
}
