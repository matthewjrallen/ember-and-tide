import { workbenchDetails } from './workbench-details.mjs';

export function workbench(p) {
  const colors = {};
  function set(color, ids) {
    for (const id of ids.trim().split(/\s+/)) {
      if (Object.hasOwn(colors, id)) throw new Error(`Duplicate workbench colour: ${id}`);
      colors[id] = color;
    }
  }
  const alpha = (color, opacity) => color + opacity;
  const transparent = '#00000000';

  // Shared surfaces and edge treatments.
  set(p.canvas, `
    editor.background editorGroup.emptyBackground tab.activeBackground tab.unfocusedActiveBackground
    peekViewEditor.background notebook.cellEditorBackground notebook.selectedCellBackground
    editorGutter.background minimap.background modernActivityBarItem.activeBackground
  `);
  set(p.surface, `
    panel.background terminal.background sideBarSectionHeader.background statusBarItem.remoteBackground
    editorStickyScroll.background breadcrumb.background notificationCenterHeader.background
    editorPane.background debugToolBar.background editorGroupHeader.noTabsBackground surface.background
  `);
  set(p.chrome, `
    activityBar.background activityBarTop.background sideBar.background titleBar.activeBackground
    titleBar.inactiveBackground editorGroupHeader.tabsBackground tab.inactiveBackground tab.unfocusedInactiveBackground
    statusBar.background statusBar.noFolderBackground statusBar.debuggingBackground commandCenter.background
    modernEditorTab.inactiveBackground panelStickyScroll.background sideBarStickyScroll.background
    modernUI.shellBackground modernUI.inactiveShellBackground modernActivityBar.background modernActivityBar.inactiveBackground
  `);
  set(p.raised, `
    input.background dropdown.background settings.textInputBackground settings.numberInputBackground
    settings.checkboxBackground keybindingLabel.background editorWidget.background editorSuggestWidget.background
    editorHoverWidget.background
    notifications.background notificationToast.border quickInput.background quickInputTitle.background
    menu.background peekViewTitle.background peekViewResult.background chat.requestBackground
    inlineChat.background editorStickyScrollHover.background
  `);
  set(p.overlay, `dropdown.listBackground button.secondaryBackground extensionButton.background`);
  set(p.code, `
    textCodeBlock.background textPreformat.background textBlockQuote.background welcomePage.tileBackground
    settings.focusedRowBackground
  `);
  set(p.hover, `
    button.secondaryHoverBackground list.hoverBackground toolbar.hoverBackground toolbar.activeBackground
    tab.hoverBackground tab.unfocusedHoverBackground commandCenter.activeBackground menubar.selectionBackground
    statusBarItem.hoverBackground statusBarItem.activeBackground settings.rowHoverBackground
    editorStickyScrollGutter.background activityBarTop.activeBackground
    editorInlayHint.background editorInlayHint.typeBackground editorInlayHint.parameterBackground
    welcomePage.tileHoverBackground notebook.cellHoverBackground modernEditorTab.hoverBackground modernTab.hoverBackground
    modernEditorTab.hoverActionBackground modernEditorTab.activeHoverBackground modernEditorTab.activeHoverActionBackground
    modernActivityBarItem.hoverBackground
  `);
  set(p.border, `
    activityBar.border sideBar.border sideBarSectionHeader.border panel.border panelSection.border
    panelSectionHeader.border statusBar.border statusBar.debuggingBorder statusBar.noFolderBorder
    titleBar.border tab.border editorGroupHeader.tabsBorder editorGroup.border window.inactiveBorder
    widget.border editorWidget.border editorHoverWidget.border editorSuggestWidget.border
    editorStickyScroll.border sideBarStickyScroll.border panelStickyScroll.border
    notifications.border notificationCenter.border
    menu.border menu.separatorBackground pickerGroup.border
    chat.requestBorder inlineChat.border notebook.cellBorderColor notebook.inactiveSelectedCellBorder
    welcomePage.tileBorder terminal.border commandCenter.inactiveBorder settings.dropdownBorder
    settings.dropdownListBorder surface.border editor.border modernPanel.border modernActivityBar.border textPreformat.border
  `);
  set(p.raised, `breadcrumbPicker.background settings.dropdownBackground panelSectionHeader.background`);
  set(alpha(p.shadow, '66'), `widget.shadow scrollbar.shadow editorStickyScroll.shadow sideBarStickyScroll.shadow panelStickyScroll.shadow notebookScrollbarSlider.background`);

  // Text, links and interactive states.
  set(p.text, `
    foreground icon.foreground modernActivityBarItem.activeForeground modernActivityBarItem.hoverForeground editor.foreground sideBar.foreground sideBarTitle.foreground
    sideBarSectionHeader.foreground activityBar.foreground titleBar.activeForeground
    panelTitle.activeForeground panelSectionHeader.foreground
    statusBar.foreground statusBar.noFolderForeground statusBar.debuggingForeground statusBarItem.remoteForeground
    tab.activeForeground modernEditorTab.activeForeground modernTab.activeForeground modernTab.hoverForeground modernEditorTab.hoverForeground
    tab.hoverForeground list.activeSelectionForeground list.inactiveSelectionForeground list.hoverForeground
    quickInput.foreground quickInputList.focusForeground quickInputList.focusIconForeground menu.foreground menu.selectionForeground
    editorWidget.foreground editorHoverWidget.foreground editorSuggestWidget.foreground editorSuggestWidget.selectedForeground editorSuggestWidget.selectedIconForeground
    input.foreground dropdown.foreground button.secondaryForeground extensionButton.foreground
    notificationCenterHeader.foreground notifications.foreground terminal.foreground
    breadcrumb.activeSelectionForeground breadcrumb.focusForeground peekViewTitleLabel.foreground
    peekViewResult.fileForeground peekViewResult.selectionForeground commandCenter.activeForeground
    commandCenter.foreground menubar.selectionForeground checkbox.foreground settings.checkboxForeground
    settings.textInputForeground settings.numberInputForeground settings.dropdownForeground
    settings.headerForeground settings.settingsHeaderHoverForeground keybindingLabel.foreground
    inlineChat.foreground debugConsoleInputIcon.foreground
  `);
  set(p.muted, `
    descriptionForeground disabledForeground activityBar.inactiveForeground activityBarTop.inactiveForeground
    titleBar.inactiveForeground tab.inactiveForeground tab.unfocusedInactiveForeground
    tab.unfocusedActiveForeground tab.unfocusedHoverForeground panelTitle.inactiveForeground
    editorLineNumber.foreground editorCodeLens.foreground editorGhostText.foreground editorInlayHint.foreground
    editorInlayHint.typeForeground editorInlayHint.parameterForeground editorWhitespace.foreground
    input.placeholderForeground breadcrumb.foreground peekViewTitleDescription.foreground peekViewResult.lineForeground
    commandCenter.inactiveForeground debugTokenExpression.name terminalCommandDecoration.defaultBackground
    notebookStatusRunningIcon.foreground gitDecoration.ignoredResourceForeground
    editorLightBulbAutoFix.foreground chat.editedFileForeground
  `);
  set(p.link, `
    textLink.foreground textLink.activeForeground textPreformat.foreground editorLink.activeForeground
    list.highlightForeground list.focusHighlightForeground
    editorSuggestWidget.highlightForeground editorSuggestWidget.focusHighlightForeground editorHoverWidget.highlightForeground
    pickerGroup.foreground editorLineNumber.activeForeground terminalCursor.foreground terminalOverviewRuler.cursorForeground
    extensionIcon.starForeground symbolIcon.referenceForeground chat.slashCommandForeground
  `);
  set(p.accent, `
    activityBar.activeBorder activityBarTop.activeBorder tab.activeBorderTop panelTitle.activeBorder
    progressBar.background editorCursor.foreground settings.modifiedItemIndicator
    editorOverviewRuler.bracketMatchForeground
  `);
  set(p.focus, `
    focusBorder sash.hoverBorder activityBar.activeFocusBorder list.focusOutline list.focusAndSelectionOutline
    button.border checkbox.selectBorder commandCenter.activeBorder settings.focusedRowBorder
    terminal.tab.activeBorder notebook.focusedCellBorder notebook.focusedEditorBorder
    window.activeBorder editorBracketMatch.border inputOption.activeBorder menu.selectionBorder
  `);
  set(p.hover, `editorHoverWidget.statusBarBackground`);
  set(p.controlBorder, `
    input.border dropdown.border checkbox.border settings.checkboxBorder settings.textInputBorder
    settings.numberInputBorder commandCenter.border keybindingLabel.border keybindingLabel.bottomBorder
    modernSash.gripForeground tab.unfocusedActiveBorderTop toolbar.hoverOutline button.secondaryBorder
  `);
  set(p.action, `
    button.background badge.background activityBarBadge.background statusBarItem.prominentBackground
    extensionButton.prominentBackground
  `);
  set(p.actionHover, `button.hoverBackground extensionButton.prominentHoverBackground statusBarItem.prominentHoverBackground`);
  set(p.onAction, `
    button.foreground badge.foreground activityBarBadge.foreground statusBarItem.prominentForeground
    extensionButton.prominentForeground
  `);
  set(p.selection, `
    selection.background list.activeSelectionBackground
    quickInputList.focusBackground menu.selectionBackground editorSuggestWidget.selectedBackground
    peekViewResult.selectionBackground checkbox.background inputOption.activeBackground chat.slashCommandBackground
  `);
  set(alpha(p.selection, 'ed'), `editor.selectionBackground terminal.selectionBackground`);
  set(p.text, `inputOption.activeForeground`);
  set(p.inactiveSelection, `
    list.inactiveSelectionBackground list.focusBackground tab.selectedBackground modernEditorTab.selectedActionBackground
  `);
  set(alpha(p.inactiveSelection, 'c8'), `editor.inactiveSelectionBackground terminal.inactiveSelectionBackground`);
  set(p.controlBorder, `editorWidget.resizeBorder`);
  set(p.canvas, `modernTab.activeBackground modernEditorTab.activeBackground modernEditorTab.activeActionBackground`);
  set(p.guide, `
    editorIndentGuide.background1 editorRuler.foreground tree.indentGuidesStroke
    tree.inactiveIndentGuidesStroke
  `);
  set(p.controlBorder, `editorIndentGuide.activeBackground1`);
  set(p.line, `editor.lineHighlightBackground editorBracketMatch.background`);
  set(p.border, `chat.checkpointSeparator`);
  set(alpha(p.accent, '10'), `editor.foldBackground`);
  set(transparent, `editor.lineHighlightBorder diffEditor.insertedTextBorder diffEditor.removedTextBorder editorGroup.dropIntoPromptBorder terminalOverviewRuler.border`);
  set(alpha(p.controlBorder, '62'), `scrollbarSlider.background minimapSlider.background`);
  set(alpha(p.controlBorder, '89'), `scrollbarSlider.hoverBackground minimapSlider.hoverBackground notebookScrollbarSlider.hoverBackground`);
  set(alpha(p.controlBorder, 'bc'), `scrollbarSlider.activeBackground minimapSlider.activeBackground notebookScrollbarSlider.activeBackground`);

  // Search and navigation highlights use translucent fills so existing decorations remain visible.
  set(alpha(p.selection, '99'), `editor.selectionHighlightBackground editor.wordHighlightBackground editor.hoverHighlightBackground`);
  set(alpha(p.accent, '28'), `editor.wordHighlightStrongBackground editor.wordHighlightTextBackground editor.linkedEditingBackground`);
  set(alpha(p.accent, '42'), `editorOverviewRuler.selectionHighlightForeground editorOverviewRuler.wordHighlightForeground editorOverviewRuler.wordHighlightStrongForeground`);
  set(alpha(p.accent, '27'), `editorGroup.dropBackground list.dropBackground terminal.dropBackground sideBar.dropBackground`);
  set(alpha(p.find, 'b5'), `editor.findMatchHighlightBackground terminal.findMatchHighlightBackground peekViewEditor.matchHighlightBackground peekViewResult.matchHighlightBackground`);
  set(alpha(p.findActive, 'd9'), `editor.findMatchBackground terminal.findMatchBackground searchEditor.findMatchBackground`);
  set(alpha(p.find, '48'), `editor.findRangeHighlightBackground editor.rangeHighlightBackground`);
  set(alpha(p.findOutline, 'bc'), `editorOverviewRuler.findMatchForeground`);
  set(p.findOutline, `
    editor.findMatchBorder terminal.findMatchBorder minimap.findMatchHighlight
    terminalOverviewRuler.findMatchForeground searchEditor.findMatchBorder editor.findMatchHighlightBorder
  `);
  set(p.text, `editor.findMatchForeground`);

  // Source control, problems and merge editor use paired icon/fill colours.
  set(p.error, `
    errorForeground list.errorForeground editorError.foreground editorOverviewRuler.errorForeground
    problemsErrorIcon.foreground notificationsErrorIcon.foreground minimap.errorHighlight
    gitDecoration.deletedResourceForeground gitDecoration.conflictingResourceForeground
    editorGutter.deletedBackground minimapGutter.deletedBackground editorOverviewRuler.deletedForeground
    terminalCommandDecoration.errorBackground
    debugIcon.breakpointForeground debugIcon.stopForeground debugIcon.disconnectForeground
    debugConsole.errorForeground testing.iconFailed testing.iconErrored testing.message.error.badgeForeground
    inputValidation.errorBorder testing.message.error.badgeBorder debugExceptionWidget.border editorMarkerNavigationError.background scmGraph.foreground2
  `);
  set(p.warning, `
    list.warningForeground editorWarning.foreground problemsWarningIcon.foreground editorOverviewRuler.warningForeground
    notificationsWarningIcon.foreground minimap.warningHighlight gitDecoration.modifiedResourceForeground
    gitDecoration.stageModifiedResourceForeground editorGutter.modifiedBackground minimapGutter.modifiedBackground
    editorOverviewRuler.modifiedForeground debugConsole.warningForeground testing.iconQueued
    editorLightBulb.foreground inputValidation.warningBorder editorMarkerNavigationWarning.background
    scmGraph.foreground3
  `);
  set(p.info, `
    editorInfo.foreground editorOverviewRuler.infoForeground problemsInfoIcon.foreground
    notificationsInfoIcon.foreground debugConsole.infoForeground inputValidation.infoBorder editorMarkerNavigationInfo.background testing.message.info.decorationForeground
    gitDecoration.renamedResourceForeground testing.iconUnset testing.iconSkipped
    editorHint.foreground scmGraph.foreground1
  `);
  set(p.success, `
    gitDecoration.addedResourceForeground gitDecoration.untrackedResourceForeground editorGutter.addedBackground
    minimapGutter.addedBackground editorOverviewRuler.addedForeground
    terminalCommandDecoration.successBackground debugIcon.startForeground testing.iconPassed
    scmGraph.foreground4
  `);
  set(p.error, `gitDecoration.stageDeletedResourceForeground`);
  set(p.muted, `gitDecoration.submoduleResourceForeground debugIcon.breakpointDisabledForeground debugIcon.breakpointUnverifiedForeground`);
  set(p.errorSurface, `inputValidation.errorBackground editorMarkerNavigationError.headerBackground statusBarItem.errorBackground testing.message.error.badgeBackground testing.message.error.lineBackground debugView.exceptionLabelBackground debugExceptionWidget.background`);
  set(p.warningSurface, `inputValidation.warningBackground editorMarkerNavigationWarning.headerBackground statusBarItem.warningBackground`);
  set(p.infoSurface, `inputValidation.infoBackground editorMarkerNavigationInfo.headerBackground`);
  set(p.text, `
    inputValidation.errorForeground inputValidation.warningForeground inputValidation.infoForeground
    statusBarItem.errorForeground statusBarItem.warningForeground
  `);
  set(p.raised, `editorMarkerNavigation.background diffEditor.diagonalFill diffEditor.unchangedRegionBackground diffEditor.unchangedCodeBackground`);
  set(p.muted, `diffEditor.unchangedRegionForeground`);
  set(alpha(p.added, 'ac'), `diffEditor.insertedLineBackground diffEditorGutter.insertedLineBackground diffEditorOverview.insertedForeground merge.currentContentBackground inlineChatDiff.inserted testing.coveredBackground`);
  set(alpha(p.removed, 'ac'), `diffEditor.removedLineBackground diffEditorGutter.removedLineBackground diffEditorOverview.removedForeground merge.incomingContentBackground inlineChatDiff.removed testing.uncoveredBackground`);
  set(alpha(p.success, '29'), `diffEditor.insertedTextBackground merge.currentHeaderBackground mergeEditor.change.background testing.coveredBorder`);
  set(alpha(p.error, '29'), `diffEditor.removedTextBackground merge.incomingHeaderBackground mergeEditor.changeBase.background testing.uncoveredBorder`);
  set(alpha(p.success, '3d'), `mergeEditor.change.word.background`);
  set(alpha(p.error, '3d'), `mergeEditor.changeBase.word.background`);
  set(alpha(p.changed, '99'), `merge.commonContentBackground merge.commonHeaderBackground mergeEditor.conflictingLines.background`);
  set(p.warning, `mergeEditor.conflict.unhandledFocused.border mergeEditor.conflict.unhandledUnfocused.border`);
  set(p.success, `mergeEditor.conflict.handledFocused.border mergeEditor.conflict.handledUnfocused.border`);
  set(p.border, `merge.border diffEditor.border diffEditor.unchangedRegionShadow`);

  // Debug, assistant, notebook, Markdown and terminal details.
  set(p.syntax.string, `debugTokenExpression.string symbolIcon.stringForeground`);
  set(p.syntax.number, `debugTokenExpression.number symbolIcon.numberForeground debugView.valueChangedHighlight`);
  set(p.syntax.boolean, `debugTokenExpression.boolean symbolIcon.booleanForeground`);
  set(p.syntax.variable, `debugTokenExpression.value symbolIcon.variableForeground`);
  set(p.syntax.call, `symbolIcon.functionForeground symbolIcon.methodForeground debugIcon.continueForeground`);
  set(p.syntax.type, `symbolIcon.classForeground symbolIcon.interfaceForeground symbolIcon.structForeground symbolIcon.typeParameterForeground`);
  set(p.syntax.property, `symbolIcon.propertyForeground symbolIcon.fieldForeground`);
  set(p.syntax.constant, `symbolIcon.constantForeground symbolIcon.enumeratorMemberForeground scmGraph.foreground5`);
  set(p.syntax.namespace, `symbolIcon.namespaceForeground symbolIcon.moduleForeground symbolIcon.packageForeground`);
  set(p.syntax.keyword, `symbolIcon.keywordForeground symbolIcon.operatorForeground`);
  set(p.border, `debugView.stateLabelBackground debugToolBar.border textSeparator.foreground settings.headerBorder`);
  set(p.text, `debugView.stateLabelForeground debugView.exceptionLabelForeground terminalCommandGuide.foreground`);
  set(alpha(p.warning, '30'), `editor.stackFrameHighlightBackground`);
  set(alpha(p.info, '30'), `editor.focusedStackFrameHighlightBackground`);
  set(p.link, `chat.avatarForeground inlineChatInput.placeholderForeground`);
  set(p.success, `chat.linesAddedForeground`);
  set(p.error, `chat.linesRemovedForeground`);
  set(p.raised, `chat.avatarBackground inlineChatInput.background notebook.outputContainerBackgroundColor`);
  set(p.border, `inlineChatInput.border notebook.outputContainerBorderColor notebook.cellToolbarSeparator`);
  set(p.focus, `inlineChatInput.focusBorder`);
  set(p.border, `chat.requestCodeBorder`);
  set(p.chrome, `notebook.focusedCellBackground notebook.inactiveFocusedCellBorder`);
  set(p.accent, `notebook.cellInsertionIndicator textBlockQuote.border`);
  set(p.success, `notebookStatusSuccessIcon.foreground`);
  set(p.error, `notebookStatusErrorIcon.foreground`);
  set(p.onAction, `terminalCursor.background`);
  set(p.canvas, `agentsPanel.background activeSessionView.background`);
  set(p.chrome, `agents.background inactiveSessionView.background chat.requestBubbleBackground`);
  set(p.raised, `agentsChatInput.background agentsNewSessionButton.background`);
  set(p.hover, `agentsNewSessionButton.hoverBackground chat.requestBubbleHoverBackground`);
  set(p.text, `agentsPanel.foreground agentsChatInput.foreground agentsNewSessionButton.foreground activeSessionView.foreground`);
  set(p.muted, `agentsChatInput.placeholderForeground inactiveSessionView.foreground chat.thinkingShimmer`);
  set(p.border, `agentsPanel.border agentsCard.border agentsBottomPanel.border chatManagement.sashBorder interactive.inactiveCodeBorder`);
  set(p.controlBorder, `agentsChatInput.border agentsNewSessionButton.border`);
  set(p.focus, `agentsChatInput.focusBorder interactive.activeCodeBorder peekView.border`);
  set(p.action, `agentsBadge.background agentsUnreadBadge.background`);
  set(p.onAction, `agentsBadge.foreground agentsUnreadBadge.foreground`);
  set(alpha(p.accent, '19'), `agentsGradient.tintColor`);
  set(alpha(p.shadow, '66'), `inlineChat.shadow`);
  set(p.info, `markdownAlert.note.foreground testing.messagePeekBorder`);
  set(p.infoSurface, `testing.messagePeekHeaderBackground testing.message.info.lineBackground`);
  set(p.success, `markdownAlert.tip.foreground`);
  set(p.syntax.constant, `markdownAlert.important.foreground`);
  set(p.warning, `markdownAlert.warning.foreground`);
  set(p.error, `markdownAlert.caution.foreground`);

  workbenchDetails(p, set);

  const ansi = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
  for (const [index, color] of p.ansi.entries()) {
    set(color, `terminal.ansi${index < 8 ? '' : 'Bright'}${ansi[index % 8]}`);
  }
  const brackets = [p.syntax.type, p.syntax.call, p.syntax.constant, p.syntax.tag, p.syntax.string, p.syntax.number];
  for (const [index, color] of brackets.entries()) {
    set(color, `editorBracketHighlight.foreground${index + 1}`);
    set(alpha(color, '28'), `editorBracketPairGuide.background${index + 1}`);
    set(alpha(color, '88'), `editorBracketPairGuide.activeBackground${index + 1}`);
  }
  set(p.error, `editorBracketHighlight.unexpectedBracket.foreground`);
  return Object.fromEntries(Object.entries(colors).sort(([left], [right]) => (left > right) - (left < right)));
}
