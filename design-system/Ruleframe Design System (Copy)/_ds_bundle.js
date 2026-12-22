/* @ds-bundle: {"format":4,"namespace":"RuleframeDesignSystem_c98a07","components":[{"name":"Bubble","sourcePath":"components/chat/Bubble.jsx"},{"name":"ChatInput","sourcePath":"components/chat/ChatInput.jsx"},{"name":"Button","sourcePath":"components/controls/Button.jsx"},{"name":"ChoiceChip","sourcePath":"components/controls/ChoiceChip.jsx"},{"name":"HintChip","sourcePath":"components/controls/HintChip.jsx"},{"name":"NavButton","sourcePath":"components/controls/NavButton.jsx"},{"name":"Segmented","sourcePath":"components/controls/Segmented.jsx"},{"name":"Stepper","sourcePath":"components/controls/Stepper.jsx"},{"name":"Tabs","sourcePath":"components/controls/Tabs.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"DayTile","sourcePath":"components/data/DayTile.jsx"},{"name":"KpiTile","sourcePath":"components/data/KpiTile.jsx"},{"name":"ProgressBar","sourcePath":"components/data/ProgressBar.jsx"},{"name":"RailRow","sourcePath":"components/data/RailRow.jsx"},{"name":"StatRow","sourcePath":"components/data/StatRow.jsx"},{"name":"RfButton","sourcePath":"components/marketing/RfButton.jsx"},{"name":"RfLabel","sourcePath":"components/marketing/RfLabel.jsx"},{"name":"AlertBar","sourcePath":"components/status/AlertBar.jsx"},{"name":"Pill","sourcePath":"components/status/Pill.jsx"},{"name":"StatusChip","sourcePath":"components/status/StatusChip.jsx"},{"name":"Verdict","sourcePath":"components/status/Verdict.jsx"}],"sourceHashes":{"components/chat/Bubble.jsx":"e60a9fea5fd4","components/chat/ChatInput.jsx":"89c0e40d8da0","components/controls/Button.jsx":"54f04985982d","components/controls/ChoiceChip.jsx":"c086738b2c1b","components/controls/HintChip.jsx":"1c9a02a28b65","components/controls/NavButton.jsx":"7ce89f830d04","components/controls/Segmented.jsx":"19494ee67e3a","components/controls/Stepper.jsx":"935fb3221a7d","components/controls/Tabs.jsx":"b3ff83c92318","components/data/Card.jsx":"9087a5321331","components/data/DayTile.jsx":"af6af47367f1","components/data/KpiTile.jsx":"ede4e95c4090","components/data/ProgressBar.jsx":"dbb33c013ac1","components/data/RailRow.jsx":"88018fceead4","components/data/StatRow.jsx":"5eb2e2ce244e","components/marketing/RfButton.jsx":"6f7edac279c4","components/marketing/RfLabel.jsx":"8e31cafd416f","components/status/AlertBar.jsx":"74cbf7398c47","components/status/Pill.jsx":"f4828f8feea9","components/status/StatusChip.jsx":"f2d5e2a5b1d6","components/status/Verdict.jsx":"81a701943c72","ui_kits/_snapshots/payoutpartner-2026-10-26/data.js":"e29c86c7bba2","ui_kits/_snapshots/payoutpartner-2026-10-26/v2-data.js":"3402c6099177","ui_kits/copilot-desktop/AccountGate.jsx":"6d58d3ecaedf","ui_kits/copilot-desktop/ChatPanel.jsx":"26b1c2a76c1a","ui_kits/copilot-desktop/HudBar.jsx":"9fa40dd32f04","ui_kits/copilot-desktop/LeftRail.jsx":"29ae6892cfd6","ui_kits/copilot-desktop/RightPanel.jsx":"37c65055bedc","ui_kits/copilot-desktop/Titlebar.jsx":"2928c69e35df","ui_kits/payoutpartner/AccountPicker.jsx":"4a742c1fcd0b","ui_kits/payoutpartner/Clean.jsx":"fb6487418d0d","ui_kits/payoutpartner/Maru.jsx":"3296ec14620b","ui_kits/payoutpartner/Shell.jsx":"f0bd313740ba","ui_kits/payoutpartner/TabDaily.jsx":"49dc9326d573","ui_kits/payoutpartner/TabJournal.jsx":"43584370a812","ui_kits/payoutpartner/TabMoney.jsx":"8caab5384772","ui_kits/payoutpartner/data.js":"e29c86c7bba2","ui_kits/payoutpartner/tweaks-panel.jsx":"d259e3a86f73","ui_kits/payoutpartner/v2-data.js":"3402c6099177","ui_kits/payoutpartner/v2-journal.jsx":"c373810de46c","ui_kits/payoutpartner/v2-left.jsx":"bb6a3f153d28","ui_kits/payoutpartner/v2-shell.jsx":"97564601da70","ui_kits/payoutpartner/v2-tabs.jsx":"97a0357fee23","ui_kits/payoutpartner/v2-tour.jsx":"b965144e2170","ui_kits/payoutpartner/v3-chat.jsx":"509c15c00d05","ui_kits/ruleframe-site/Hero.jsx":"d18ad8afb766","ui_kits/ruleframe-site/Nav.jsx":"6005f62ecdc6","ui_kits/ruleframe-site/Sections.jsx":"88dc45d9bbf1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RuleframeDesignSystem_c98a07 = window.RuleframeDesignSystem_c98a07 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/chat/Bubble.jsx
try { (() => {
function Bubble({
  role = 'assistant',
  children,
  style
}) {
  if (role === 'system') return /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'center',
      maxWidth: '100%',
      fontSize: 'var(--fs-caption)',
      lineHeight: 1.55,
      color: 'var(--text-dim)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-pill)',
      padding: '6px 14px',
      textAlign: 'center',
      overflowWrap: 'anywhere',
      ...style
    }
  }, children);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: role === 'user' ? 'flex-end' : 'flex-start',
      maxWidth: '82%',
      background: role === 'user' ? 'var(--surface2)' : 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-bubble)',
      padding: 'var(--pad-block)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--text)',
      boxShadow: 'none',
      overflowWrap: 'anywhere',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Bubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/chat/Bubble.jsx", error: String((e && e.message) || e) }); }

// components/chat/ChatInput.jsx
try { (() => {
function ChatInput({
  value,
  onChange,
  onSend,
  placeholder = 'Ask for analysis, log a trade, check patterns...',
  hints = [],
  onHint,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '12px 16px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-bubble)',
      padding: '6px 6px 6px 14px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: e => onChange && onChange(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && onSend) onSend();
    },
    placeholder: placeholder,
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 14
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Send",
    onClick: onSend,
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-nav)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontWeight: 800,
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\u2191")), hints.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 10
    }
  }, hints.map(h => /*#__PURE__*/React.createElement("button", {
    key: h,
    onClick: () => onHint && onHint(h),
    style: {
      fontFamily: 'inherit',
      fontSize: 'var(--fs-caption)',
      padding: '5px 11px',
      borderRadius: 'var(--radius-chip)',
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, h))));
}
Object.assign(__ds_scope, { ChatInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/chat/ChatInput.jsx", error: String((e && e.message) || e) }); }

// components/controls/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontFamily: 'inherit',
  fontSize: 'var(--fs-btn)',
  fontWeight: 700,
  padding: 'var(--pad-btn)',
  borderRadius: 'var(--radius-btn)',
  border: '1px solid var(--border)',
  background: 'var(--surface2)',
  color: 'var(--text-dim)',
  cursor: 'pointer',
  boxShadow: 'none',
  lineHeight: 1.3,
  whiteSpace: 'nowrap',
  transition: 'border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out)'
};
const variants = {
  neutral: {},
  accent: {
    background: 'var(--accent)',
    borderColor: 'var(--accent)',
    color: 'var(--accent-active-text)'
  },
  cyan: {
    background: 'var(--cyan)',
    borderColor: 'var(--cyan)',
    color: 'var(--accent-active-text)'
  },
  danger: {
    borderColor: 'var(--red)',
    color: 'var(--red)',
    fontWeight: 600
  },
  amber: {
    background: 'var(--amber)',
    borderColor: 'var(--amber)',
    color: '#1a1400'
  },
  light: {
    background: 'var(--text)',
    borderColor: 'var(--text)',
    color: 'var(--bg)'
  }
};
const sizes = {
  sm: {
    fontSize: 'var(--fs-caption)',
    padding: '5px 9px'
  },
  md: {},
  lg: {
    fontSize: 'var(--fs-body)',
    padding: '9px 14px',
    borderRadius: 'var(--radius-nav)'
  }
};
function Button({
  variant = 'neutral',
  size = 'md',
  active = false,
  disabled = false,
  icon,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const v = variants[variant] || {};
  const hover = h && !disabled ? variant === 'neutral' ? {
    borderColor: 'var(--border2)',
    color: 'var(--text)'
  } : variant === 'danger' ? {
    background: 'var(--red)',
    color: '#fff'
  } : {
    filter: 'brightness(1.1)'
  } : {};
  const act = active && variant === 'neutral' ? {
    borderColor: 'var(--accent)',
    color: 'var(--text)'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...base,
      ...v,
      ...sizes[size],
      ...act,
      ...hover,
      ...(disabled ? {
        opacity: .6,
        cursor: 'not-allowed'
      } : {}),
      ...style
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, icon), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Button.jsx", error: String((e && e.message) || e) }); }

// components/controls/ChoiceChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  go: ['var(--green)', 'var(--green-tint)'],
  caution: ['var(--amber)', 'var(--amber-tint)'],
  stop: ['var(--red)', 'var(--red-tint)'],
  neutral: ['var(--text-mid)', 'transparent'],
  london: ['var(--london)', 'color-mix(in srgb,var(--london) 8%,transparent)'],
  ny: ['var(--ny)', 'color-mix(in srgb,var(--ny) 8%,transparent)']
};
function ChoiceChip({
  selected = false,
  tone = 'go',
  size = 'sm',
  icon,
  children,
  style,
  ...rest
}) {
  const [c, bg] = tones[tone] || tones.go;
  const s = size === 'md' ? {
    fontSize: 'var(--fs-tag)',
    padding: '6px 14px',
    borderRadius: 'var(--radius-choice-md)'
  } : {
    fontSize: 'var(--fs-micro)',
    padding: '4px 7px',
    borderRadius: 'var(--radius-choice)'
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-pressed": selected,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontFamily: 'inherit',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
      border: '1px solid var(--border)',
      background: 'transparent',
      color: 'var(--text-dim)',
      transition: 'all var(--dur-fast) var(--ease-out)',
      ...s,
      ...(selected ? {
        borderColor: 'color-mix(in srgb,' + c + ' 55%,transparent)',
        color: c,
        background: bg,
        fontWeight: 700
      } : {}),
      ...style
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, icon), children);
}
Object.assign(__ds_scope, { ChoiceChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/ChoiceChip.jsx", error: String((e && e.message) || e) }); }

// components/controls/HintChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function HintChip({
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      fontFamily: 'inherit',
      fontSize: 'var(--fs-caption)',
      padding: '5px 11px',
      borderRadius: 'var(--radius-chip)',
      background: 'var(--surface2)',
      border: '1px solid ' + (h ? 'var(--border2)' : 'var(--border)'),
      color: h ? 'var(--text)' : 'var(--text-dim)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { HintChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/HintChip.jsx", error: String((e && e.message) || e) }); }

// components/controls/NavButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavButton({
  tone = 'default',
  icon,
  trailing,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const s = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    textAlign: 'left',
    padding: '10px 12px',
    borderRadius: 'var(--radius-nav)',
    background: 'var(--surface2)',
    border: '1px solid transparent',
    color: 'var(--text-dim)',
    fontFamily: 'inherit',
    fontSize: 'var(--fs-small)',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)'
  };
  let ic = 'var(--text-dim)';
  if (tone === 'primary') {
    Object.assign(s, {
      borderColor: 'var(--green)',
      color: 'var(--text)',
      background: 'linear-gradient(90deg,color-mix(in srgb,var(--green) 14%,transparent),transparent 75%)'
    });
    ic = 'var(--green)';
  }
  if (tone === 'hero') {
    Object.assign(s, {
      borderColor: 'var(--green)',
      color: 'var(--text)',
      background: 'linear-gradient(90deg,color-mix(in srgb,var(--green) 14%,transparent),transparent 75%)',
      padding: '14px 14px',
      fontSize: 'var(--fs-lead)',
      fontWeight: 800
    });
    ic = 'var(--green)';
  }
  if (tone === 'danger') {
    Object.assign(s, {
      borderColor: 'var(--red)',
      color: 'var(--red)',
      background: 'linear-gradient(90deg,color-mix(in srgb,var(--red) 12%,transparent),transparent 75%)'
    });
    ic = 'var(--red)';
  }
  if (h && tone === 'default') {
    s.borderColor = 'var(--border2)';
    s.color = 'var(--text)';
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...s,
      ...style
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 16,
      textAlign: 'center',
      color: ic
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), trailing != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, trailing));
}
Object.assign(__ds_scope, { NavButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/NavButton.jsx", error: String((e && e.message) || e) }); }

// components/controls/Segmented.jsx
try { (() => {
function Segmented({
  options = [],
  value,
  onChange,
  tone = 'accent',
  size = 'md',
  style
}) {
  const act = tone === 'amber' ? {
    background: 'var(--amber)',
    color: '#231a05'
  } : tone === 'light' ? {
    background: 'var(--text)',
    color: 'var(--bg)'
  } : {
    background: 'var(--accent)',
    color: 'var(--accent-active-text)'
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "group",
    style: {
      display: 'inline-flex',
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-seg)',
      padding: 2,
      ...style
    }
  }, options.map(o => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    const on = v === value;
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      "aria-pressed": on,
      onClick: () => onChange && onChange(v),
      style: {
        padding: size === 'sm' ? '4px 9px' : 'var(--pad-seg)',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'inherit',
        fontSize: size === 'sm' ? 'var(--fs-tag)' : 'var(--fs-caption)',
        fontWeight: 700,
        letterSpacing: '.04em',
        cursor: 'pointer',
        background: 'transparent',
        color: 'var(--text-dim)',
        transition: 'background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)',
        ...(on ? act : {})
      }
    }, l);
  }));
}
Object.assign(__ds_scope, { Segmented });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Segmented.jsx", error: String((e && e.message) || e) }); }

// components/controls/Stepper.jsx
try { (() => {
function Stepper({
  value,
  onDec,
  onInc,
  decLabel = 'Decrease',
  incLabel = 'Increase',
  style
}) {
  const b = {
    width: 22,
    height: 22,
    display: 'grid',
    placeItems: 'center',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    background: 'var(--surface2)',
    color: 'var(--text-dim)',
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
    padding: 0
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": decLabel,
    onClick: onDec,
    style: b
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 'var(--fs-value)',
      minWidth: 28,
      textAlign: 'center',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": incLabel,
    onClick: onInc,
    style: b
  }, "+"));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/controls/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  value,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      flexWrap: 'nowrap',
      gap: 3,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      ...style
    }
  }, tabs.map(t => {
    const v = typeof t === 'string' ? t : t.value;
    const l = typeof t === 'string' ? t : t.label;
    const on = v === value;
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(v),
      style: {
        fontFamily: 'inherit',
        fontSize: 'var(--fs-tab)',
        fontWeight: 700,
        padding: '6px 7px',
        minWidth: 0,
        flex: '0 1 auto',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        borderRadius: 'var(--radius-tab)',
        cursor: 'pointer',
        background: on ? 'var(--accent)' : 'var(--surface)',
        border: '1px solid ' + (on ? 'var(--accent)' : 'var(--border)'),
        color: on ? 'var(--accent-active-text)' : 'var(--text-dim)'
      }
    }, l);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
const edges = {
  stop: 'var(--red)',
  go: 'var(--green)',
  caution: 'var(--amber)',
  focus: 'var(--accent)'
};
function Card({
  title,
  aside,
  tone,
  edge,
  radius = 'var(--radius-card)',
  children,
  style
}) {
  const c = tone ? edges[tone] : null;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: tone ? 'linear-gradient(90deg,color-mix(in srgb,' + c + ' 10%,transparent),transparent 75%),var(--surface)' : 'var(--surface)',
      border: '1px solid ' + (c || 'var(--border)'),
      borderLeft: edge ? '3px solid ' + (edges[edge] || 'var(--accent)') : undefined,
      borderRadius: radius,
      padding: 'var(--pad-block)',
      boxShadow: 'none',
      ...style
    }
  }, (title || aside) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 10
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-caption)',
      fontWeight: 700,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, title), aside), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/DayTile.jsx
try { (() => {
function DayTile({
  dow,
  date,
  pnl,
  meta,
  breaches,
  check,
  result = 'future',
  style
}) {
  const r = {
    green: ['var(--green-tint)', 'color-mix(in srgb,var(--green) 40%,transparent)', 'var(--green)'],
    red: ['var(--red-tint)', 'color-mix(in srgb,var(--red) 40%,transparent)', 'var(--red)'],
    flat: ['var(--surface3)', 'var(--border)', 'var(--text)'],
    held: ['color-mix(in srgb,var(--accent) 13%,transparent)', 'color-mix(in srgb,var(--accent) 45%,transparent)', 'var(--accent)'],
    future: ['transparent', 'var(--border)', 'var(--text-dim)']
  }[result];
  const dashed = result === 'future' || result === 'held';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 1,
      minHeight: 92,
      padding: '6px 5px',
      border: '1px ' + (dashed ? 'dashed' : 'solid') + ' ' + r[1],
      borderRadius: 'var(--radius-sm)',
      background: r[0],
      opacity: result === 'future' ? .5 : 1,
      minWidth: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-micro)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '.06em',
      color: 'var(--text-mid)'
    }
  }, dow), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 8,
      color: 'var(--text-dim)',
      marginBottom: 3
    }
  }, date), result === 'future' ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-dim)',
      margin: 'auto 0',
      textAlign: 'center'
    }
  }, "\u2014") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: result === 'held' ? 11 : 13,
      letterSpacing: result === 'held' ? '.08em' : 0,
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      color: r[2]
    }
  }, pnl), meta && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 8,
      color: 'var(--text-dim)'
    }
  }, meta), breaches && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 8,
      marginTop: 'auto',
      color: 'var(--red)'
    }
  }, breaches), check && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 7,
      letterSpacing: '.05em',
      padding: '1px 4px',
      borderRadius: 3,
      alignSelf: 'flex-start',
      marginTop: 2,
      background: check === 'GO' ? 'var(--green-tint)' : 'var(--red-tint)',
      color: check === 'GO' ? 'var(--green)' : 'var(--red)'
    }
  }, check)));
}
Object.assign(__ds_scope, { DayTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DayTile.jsx", error: String((e && e.message) || e) }); }

// components/data/KpiTile.jsx
try { (() => {
const c = {
  green: 'var(--green)',
  red: 'var(--red)',
  amber: 'var(--amber)',
  accent: 'var(--accent)'
};
function KpiTile({
  label,
  value,
  tone,
  sub,
  size = 'md',
  align = 'center',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: '7px 8px',
      textAlign: align,
      minWidth: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-dim)',
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      lineHeight: 1.4
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size === 'lg' ? 'var(--fs-quad)' : 'var(--fs-kpi)',
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      marginTop: 2,
      color: tone ? c[tone] : 'var(--text)',
      lineHeight: 1.2
    }
  }, value), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-dim)',
      lineHeight: 1.4,
      marginTop: 2
    }
  }, sub));
}
Object.assign(__ds_scope, { KpiTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/KpiTile.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressBar.jsx
try { (() => {
function ProgressBar({
  value = 0,
  tone = 'green',
  height = 4,
  style
}) {
  const c = {
    green: 'var(--green)',
    red: 'var(--red)',
    amber: 'var(--amber)',
    accent: 'var(--accent)'
  }[tone];
  return /*#__PURE__*/React.createElement("div", {
    role: "progressbar",
    "aria-valuenow": value,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    style: {
      height,
      background: 'var(--border)',
      borderRadius: 3,
      overflow: 'hidden',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: Math.max(0, Math.min(100, value)) + '%',
      background: c,
      borderRadius: 3,
      transition: 'width .5s ease'
    }
  }));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/data/RailRow.jsx
try { (() => {
function RailRow({
  label,
  value,
  valueTone,
  sub,
  state,
  open = false,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  const vc = {
    green: 'var(--green)',
    red: 'var(--red)',
    amber: 'var(--amber)'
  }[valueTone] || 'var(--text)';
  const alert = state === 'alert';
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-expanded": open,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 10px',
      alignItems: 'center',
      gap: 8,
      width: '100%',
      textAlign: 'left',
      padding: 'var(--pad-row)',
      borderRadius: 'var(--radius-row)',
      background: alert ? 'var(--red-dim),var(--surface)' : h ? 'var(--surface2)' : 'var(--surface)',
      border: '1px solid ' + (alert ? 'var(--red)' : state === 'warn' ? 'var(--amber)' : open ? 'var(--accent)' : h ? 'var(--border2)' : 'var(--border)'),
      color: 'var(--text)',
      fontFamily: 'inherit',
      cursor: 'pointer',
      transition: 'border-color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      fontWeight: 700,
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      minWidth: 0
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-value)',
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      color: vc,
      whiteSpace: 'nowrap'
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: 'var(--text-dim)',
      fontSize: 14,
      lineHeight: 1,
      transform: open ? 'rotate(90deg)' : 'none',
      transition: 'transform var(--dur-fast) var(--ease-out)'
    }
  }, "\u203A"), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: '1 / -1',
      fontSize: 11.5,
      lineHeight: 1.45,
      color: alert ? 'var(--red)' : 'var(--text-dim)',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, sub));
}
Object.assign(__ds_scope, { RailRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/RailRow.jsx", error: String((e && e.message) || e) }); }

// components/data/StatRow.jsx
try { (() => {
const c = {
  green: 'var(--green)',
  red: 'var(--red)',
  amber: 'var(--amber)'
};
function StatRow({
  label,
  value,
  tone,
  pill = false,
  mono = true,
  style
}) {
  const col = tone ? c[tone] : 'var(--text)';
  const p = pill && (tone === 'green' || tone === 'red') ? {
    padding: '2px 8px',
    borderRadius: 5,
    background: 'linear-gradient(90deg,transparent,color-mix(in srgb,' + col + ' 14%,transparent) 60%,transparent)'
  } : {};
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 10,
      padding: '4px 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      fontSize: 'var(--fs-small)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mono ? 'var(--font-mono)' : 'inherit',
      fontSize: 'var(--fs-body)',
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      color: col,
      whiteSpace: 'nowrap',
      ...p
    }
  }, value));
}
Object.assign(__ds_scope, { StatRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatRow.jsx", error: String((e && e.message) || e) }); }

// components/marketing/RfButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function RfButton({
  variant = 'ink',
  size = 'md',
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const v = {
    ink: {
      background: 'var(--rf-ink)',
      borderColor: 'var(--rf-ink)',
      color: 'var(--rf-paper)',
      opacity: h ? .86 : 1
    },
    ghost: {
      background: 'transparent',
      color: 'var(--rf-ink)',
      borderColor: h ? 'var(--rf-ink)' : 'var(--rf-rule)'
    },
    lamp: {
      background: 'var(--rf-lamp)',
      borderColor: 'var(--rf-lamp)',
      color: '#141210',
      opacity: h ? .86 : 1
    }
  }[variant];
  return /*#__PURE__*/React.createElement("a", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      fontFamily: 'var(--font-rf-sans)',
      fontSize: size === 'sm' ? '.8125rem' : '.875rem',
      fontWeight: 500,
      padding: size === 'sm' ? '7px 14px' : '9px 18px',
      border: '1px solid',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'opacity 180ms,border-color 180ms',
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { RfButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/RfButton.jsx", error: String((e && e.message) || e) }); }

// components/marketing/RfLabel.jsx
try { (() => {
function RfLabel({
  dot,
  children,
  boxed = false,
  style
}) {
  const l = /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-rf-mono)',
      fontSize: 'var(--rf-fs-label)',
      fontWeight: 500,
      letterSpacing: 'var(--rf-tracking-label)',
      textTransform: 'uppercase',
      color: boxed ? 'var(--rf-ink-2)' : 'var(--rf-ink-3)'
    }
  }, children);
  if (!boxed) return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--rf-ok)'
    }
  }), l);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      border: '1px solid var(--rf-rule)',
      background: 'var(--rf-card)',
      padding: '6px 13px',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--rf-ok)'
    }
  }), l);
}
Object.assign(__ds_scope, { RfLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/RfLabel.jsx", error: String((e && e.message) || e) }); }

// components/status/AlertBar.jsx
try { (() => {
function AlertBar({
  tone = 'stop',
  pulse = true,
  children,
  style
}) {
  const c = tone === 'caution' ? 'var(--amber)' : 'var(--red)';
  return /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      background: c,
      color: tone === 'caution' ? '#1a1400' : '#fff',
      fontWeight: 800,
      fontSize: 'var(--fs-body)',
      letterSpacing: '.06em',
      textAlign: 'center',
      padding: '7px 12px',
      animation: pulse ? 'rf-pulse var(--pulse-alarm) ease-in-out infinite' : 'none',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { AlertBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/AlertBar.jsx", error: String((e && e.message) || e) }); }

// components/status/Pill.jsx
try { (() => {
const t = {
  go: 'var(--green)',
  nogo: 'var(--red)',
  pending: 'var(--amber)',
  neutral: 'var(--text-dim)',
  accent: 'var(--accent)'
};
function Pill({
  tone = 'neutral',
  size = 'sm',
  children,
  style
}) {
  const c = t[tone] || t.neutral;
  const s = size === 'lg' ? {
    fontSize: 'var(--fs-caption)',
    padding: '4px 12px',
    borderRadius: 'var(--radius-pill)',
    fontWeight: 700,
    letterSpacing: 'normal'
  } : size === 'md' ? {
    fontSize: 'var(--fs-caption)',
    padding: '2px 8px',
    borderRadius: 'var(--radius-sm)',
    fontWeight: 800,
    letterSpacing: '.04em'
  } : {
    fontSize: 'var(--fs-micro)',
    padding: '2px 6px',
    borderRadius: 5,
    fontWeight: 800,
    letterSpacing: 'var(--tracking-pill)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      whiteSpace: 'nowrap',
      background: 'var(--surface2)',
      border: '1px solid ' + (tone === 'neutral' ? 'var(--border)' : c),
      color: c,
      lineHeight: 1.3,
      ...s,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/Pill.jsx", error: String((e && e.message) || e) }); }

// components/status/StatusChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const st = {
  armed: 'var(--green)',
  ok: 'var(--green)',
  alarm: 'var(--amber)',
  warn: 'var(--amber)',
  blind: 'var(--red)',
  failed: 'var(--red)',
  off: 'var(--text-dim)',
  idle: 'var(--text-dim)'
};
function StatusChip({
  state = 'idle',
  pulse,
  children,
  style,
  ...rest
}) {
  const c = st[state] || st.idle;
  const bad = state === 'blind' || state === 'failed';
  const p = pulse ?? bad;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "status",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: 'var(--pad-chip)',
      borderRadius: 'var(--radius-chip)',
      fontSize: 'var(--fs-caption)',
      fontWeight: 600,
      letterSpacing: '.02em',
      whiteSpace: 'nowrap',
      background: 'var(--surface)',
      color: c,
      border: '1px ' + (state === 'off' ? 'dashed' : 'solid') + ' ' + (state === 'off' || state === 'idle' ? 'var(--border)' : 'color-mix(in srgb,' + c + ' ' + (bad ? 55 : 45) + '%,transparent)'),
      animation: p ? 'rf-pulse var(--pulse-guard) ease-in-out infinite' : 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'currentColor',
      flex: 'none'
    }
  }), children);
}
Object.assign(__ds_scope, { StatusChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/StatusChip.jsx", error: String((e && e.message) || e) }); }

// components/status/Verdict.jsx
try { (() => {
const t = {
  caution: ['var(--amber)', 'var(--amber-dim)'],
  stop: ['var(--red)', 'var(--red-dim)'],
  go: ['var(--green)', 'var(--green-dim)'],
  focus: ['var(--accent)', 'linear-gradient(90deg,var(--accent-dim),transparent 70%)'],
  neutral: ['var(--border2)', 'var(--surface2)']
};
function Verdict({
  tone = 'caution',
  icon,
  children,
  style
}) {
  const [c, bg] = t[tone] || t.caution;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'flex-start',
      fontSize: 'var(--fs-body)',
      lineHeight: 1.5,
      fontWeight: 600,
      padding: '10px 12px',
      borderLeft: '3px solid ' + c,
      background: bg,
      borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
      color: 'var(--text)',
      ...style
    }
  }, icon != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, children));
}
Object.assign(__ds_scope, { Verdict });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/status/Verdict.jsx", error: String((e && e.message) || e) }); }

// ui_kits/_snapshots/payoutpartner-2026-10-26/data.js
try { (() => {
// Sample numbers only (brief: never real IDs or balances). Dates D/M/YYYY, times IST.
window.PP = {
  accounts: [{
    slot: 1,
    name: 'Lucid A',
    size: '50K',
    stage: 'EVAL',
    balance: 50420,
    last: '24/10/2026',
    cta: 'Trade this'
  }, {
    slot: 2,
    name: 'Lucid B',
    size: '100K',
    stage: 'FUNDED',
    balance: 101180,
    last: '23/10/2026',
    cta: 'Continue'
  }, {
    slot: 3,
    name: null,
    size: '50K',
    stage: 'EVAL',
    balance: null,
    last: null,
    cta: 'Trade this'
  }, {
    slot: 4,
    name: 'Apex C',
    size: '50K',
    stage: 'BREACHED',
    balance: 47960,
    last: '14/10/2026',
    idle: '12 days',
    cta: 'Start fresh'
  }, {
    slot: 5,
    name: null,
    size: '50K',
    stage: 'EVAL',
    balance: null,
    last: null,
    cta: 'Trade this'
  }],
  terms: {
    '50K': {
      target: 53000,
      dayCap: 1111,
      start: 50000
    },
    '100K': {
      target: 106000,
      dayCap: 2200,
      start: 100000
    }
  },
  // one row per trading day — fields mirror gr_history.json (pnl, peak, giveback, maxSize, over, disc, revenge, n)
  days: [{
    d: '1/10/2026',
    dow: 'Th',
    pnl: 120,
    peak: 150,
    trough: -40,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 88,
    revenge: 0,
    n: 2
  }, {
    d: '2/10/2026',
    dow: 'Fr',
    pnl: -80,
    peak: 60,
    trough: -120,
    giveback: 140,
    maxSize: 4,
    over: 0,
    disc: 72,
    revenge: 1,
    n: 3
  }, {
    d: '5/10/2026',
    dow: 'Mo',
    pnl: 240,
    peak: 240,
    trough: -10,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 92,
    revenge: 0,
    n: 2
  }, {
    d: '6/10/2026',
    dow: 'Tu',
    pnl: -310,
    peak: 420,
    trough: -330,
    giveback: 730,
    maxSize: 8,
    over: 2,
    disc: 31,
    revenge: 4,
    n: 11
  }, {
    d: '7/10/2026',
    dow: 'We',
    pnl: 60,
    peak: 90,
    trough: -30,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 81,
    revenge: 0,
    n: 2
  }, {
    d: '8/10/2026',
    dow: 'Th',
    pnl: 0,
    peak: 40,
    trough: -40,
    giveback: 40,
    maxSize: 2,
    over: 0,
    disc: 70,
    revenge: 0,
    n: 2
  }, {
    d: '9/10/2026',
    dow: 'Fr',
    pnl: 180,
    peak: 200,
    trough: -20,
    giveback: 20,
    maxSize: 4,
    over: 0,
    disc: 86,
    revenge: 0,
    n: 3
  }, {
    d: '12/10/2026',
    dow: 'Mo',
    pnl: -120,
    peak: 30,
    trough: -140,
    giveback: 150,
    maxSize: 2,
    over: 0,
    disc: 64,
    revenge: 1,
    n: 4
  }, {
    d: '13/10/2026',
    dow: 'Tu',
    pnl: 210,
    peak: 260,
    trough: -15,
    giveback: 50,
    maxSize: 4,
    over: 0,
    disc: 84,
    revenge: 0,
    n: 2
  }, {
    d: '14/10/2026',
    dow: 'We',
    pnl: 95,
    peak: 95,
    trough: 0,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 90,
    revenge: 0,
    n: 1
  }, {
    d: '15/10/2026',
    dow: 'Th',
    pnl: -60,
    peak: 110,
    trough: -90,
    giveback: 170,
    maxSize: 4,
    over: 0,
    disc: 66,
    revenge: 1,
    n: 4
  }, {
    d: '16/10/2026',
    dow: 'Fr',
    pnl: 140,
    peak: 180,
    trough: -25,
    giveback: 40,
    maxSize: 2,
    over: 0,
    disc: 82,
    revenge: 0,
    n: 2
  }, {
    d: '19/10/2026',
    dow: 'Mo',
    pnl: -80,
    peak: 20,
    trough: -110,
    giveback: 100,
    maxSize: 2,
    over: 0,
    disc: 70,
    revenge: 0,
    n: 3
  }, {
    d: '20/10/2026',
    dow: 'Tu',
    pnl: 150,
    peak: 170,
    trough: -30,
    giveback: 20,
    maxSize: 2,
    over: 0,
    disc: 87,
    revenge: 0,
    n: 2
  }, {
    d: '21/10/2026',
    dow: 'We',
    pnl: 240,
    peak: 240,
    trough: -20,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 91,
    revenge: 0,
    n: 2
  }, {
    d: '22/10/2026',
    dow: 'Th',
    pnl: -40,
    peak: 80,
    trough: -60,
    giveback: 120,
    maxSize: 4,
    over: 0,
    disc: 74,
    revenge: 0,
    n: 3
  }, {
    d: '23/10/2026',
    dow: 'Fr',
    pnl: -80,
    peak: 40,
    trough: -100,
    giveback: 120,
    maxSize: 2,
    over: 0,
    disc: 71,
    revenge: 1,
    n: 3
  }, {
    d: '24/10/2026',
    dow: 'Sa',
    pnl: 180,
    peak: 210,
    trough: -20,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 89,
    revenge: 0,
    n: 2
  }],
  trades: [{
    t: '10:42',
    side: 'Long',
    qty: 2,
    sym: 'MNQ',
    pnl: 60,
    h5: 110,
    h2: -40,
    eod: 210
  }, {
    t: '11:15',
    side: 'Long',
    qty: 2,
    sym: 'MNQ',
    pnl: 120,
    h5: 95,
    h2: 180,
    eod: 150
  }, {
    t: '19:08',
    side: 'Short',
    qty: 2,
    sym: 'MNQ',
    pnl: -40,
    h5: -70,
    h2: 30,
    eod: -120
  }, {
    t: '19:31',
    side: 'Long',
    qty: 1,
    sym: 'MGC',
    pnl: 40,
    h5: 65,
    h2: 140,
    eod: 90
  }],
  // funded_by: 'own' (hangs from root = you) or account id that paid out
  cost: [{
    d: '2/7/2026',
    firm: 'Apex',
    acct: 'Apex 1',
    id: 'apex1',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '11/7/2026',
    firm: 'Apex',
    acct: 'Apex 2',
    id: 'apex2',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '3/8/2026',
    firm: 'Topstep',
    acct: 'TS 1',
    id: 'ts1',
    size: '50K',
    fee: 165,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '20/8/2026',
    firm: 'Lucid',
    acct: 'Lucid B',
    id: 'lucidb',
    size: '100K',
    fee: 240,
    status: 'funded',
    funded_by: 'own'
  }, {
    d: '14/9/2026',
    firm: 'Apex',
    acct: 'Apex C',
    id: 'apexc',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '2/10/2026',
    firm: 'Lucid',
    acct: 'Lucid A',
    id: 'lucida',
    size: '50K',
    fee: 150,
    status: 'active',
    funded_by: 'lucidb'
  }, {
    d: '—',
    firm: 'Resets ×3',
    acct: '—',
    id: 'resets',
    size: '—',
    fee: 184,
    status: '—',
    funded_by: 'own'
  }],
  payouts: [{
    d: '30/9/2026',
    from: 'Lucid B',
    amount: 900
  }],
  split: {
    recover: 50,
    next: 30,
    you: 20
  },
  gate: {
    bodyStreak: 4,
    need: 10,
    cooldown: 0
  },
  family: {
    elders: [{
      id: 'apex1',
      name: 'Apex 1',
      size: '50K',
      breached: '9/7/2026',
      best: {
        pnl: 735,
        peak: 760,
        trough: -20
      },
      lesson: 'Sized to 18 against a cap of 4 after being +$735.'
    }, {
      id: 'apex2',
      name: 'Apex 2',
      size: '50K',
      breached: '1/8/2026',
      best: {
        pnl: 310,
        peak: 340,
        trough: -30
      },
      lesson: 'Moved the stop twice on one trade.'
    }, {
      id: 'ts1',
      name: 'TS 1',
      size: '50K',
      breached: '28/8/2026',
      best: {
        pnl: 280,
        peak: 280,
        trough: -10
      },
      lesson: 'Traded both sides of a news candle.'
    }, {
      id: 'apexc',
      name: 'Apex C',
      size: '50K',
      breached: '14/10/2026',
      best: {
        pnl: 260,
        peak: 290,
        trough: -20
      },
      lesson: 'Four revenge re-entries after the first stop.'
    }],
    maru: {
      id: 'lucidb',
      name: 'Lucid B',
      size: '100K',
      stage: 'FUNDED',
      since: '20/8/2026',
      best: {
        pnl: 240,
        peak: 240,
        trough: 0
      },
      payouts: 1
    },
    children: [{
      id: 'lucida',
      name: 'Lucid A',
      size: '50K',
      stage: 'EVAL',
      paidBy: 'Payout #1 · Next pot',
      best: {
        pnl: 240,
        peak: 240,
        trough: -10
      }
    }]
  },
  partners: ['Firm A · 50K eval', 'Firm B · 50K eval', 'Firm C · reset deal', 'Data / platform', 'Firm D · 25K eval']
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_snapshots/payoutpartner-2026-10-26/data.js", error: String((e && e.message) || e) }); }

// ui_kits/_snapshots/payoutpartner-2026-10-26/v2-data.js
try { (() => {
// Extra sample data for v2 — mirrors sections of the original app (app/renderer/index.html).
Object.assign(window.PP, {
  instrument: {
    sym: 'MNQ',
    price: 20423.5,
    tf: '15M'
  },
  guards: [{
    id: 'size',
    name: 'Size guard',
    state: 'armed',
    detail: 'ARMED · cap 4 · flat'
  }, {
    id: 'stop',
    name: 'Per-trade stop',
    state: 'armed',
    detail: 'ARMED · $300'
  }, {
    id: 'prot',
    name: 'Protection',
    state: 'armed',
    detail: 'ARMED · G32'
  }],
  feedChecks: [['Chart bridge', 'ok', 'CDP 9222 attached'], ['Broker panel', 'ok', 'positions table read 3s ago'], ['Bar archive', 'ok', '15M bars current']],
  lastExit: {
    verdict: 'HIGHER than your last exit (20419.00)',
    score: '7/10 Strong · 5m',
    detail: 'Now 20423.00 vs exit 20419.00 = +4.00 pts',
    money: '2c +$16 · 4c +$32 (MNQ $2/pt)',
    bias: 'Matches your declared bias (long).'
  },
  dayPlan: {
    doneAt: 300,
    satisfaction: '$180 of $300',
    evalChunk: '$368 / day · 7 days',
    stopsLeft: 2,
    streakGate: 2,
    payoutWatch: '—',
    size: 2,
    brk: '—',
    sizeCap: 4,
    trades: 2,
    maxTrades: 3
  },
  news: [{
    day: 'Mon 26/10',
    items: [],
    past: true
  }, {
    day: 'Tue 27/10',
    items: [['CB Consumer Confidence', '19:30', 'high']],
    today: true
  }, {
    day: 'Wed 28/10',
    items: [['ADP Employment', '17:45', 'high'], ['FOMC Statement', '23:30', 'high']]
  }, {
    day: 'Thu 29/10',
    items: [['Advance GDP q/q', '18:00', 'high'], ['Unemployment Claims', '18:00', 'high']]
  }, {
    day: 'Fri 30/10',
    items: [['Core PCE m/m', '18:00', 'high']]
  }],
  ticket: {
    side: 'Long',
    qty: 2,
    entry: 20418.25,
    stop: 20402.25,
    target: 20450.25,
    risk: 64,
    reward: 128,
    playbook: 'A · 15M engulf at pre-marked zone'
  },
  playbooks: [['A', '15M engulf at pre-marked zone', true, false], ['B', 'London sweep + reclaim', true, true], ['C', 'ADX long-only breakout', false, true], ['D', 'NY open drive', false, true]],
  framework: [['HTF bias set (4H / 1H)', true], ['Zone pre-marked', true], ['Liquidity taken', false], ['5M confirmation', false], ['Risk inside cap', true]],
  monitors: [['Engulf 1H', 'on', '14:00 bullish'], ['Engulf 30M', 'on', '—'], ['Engulf 15M', 'on', '19:15 bearish'], ['Engulf 5M', 'off', '—'], ['FVG 30M', 'on', '30124–30126 (2.0 pt)'], ['SFP 30M', 'on', 'none since 13:30'], ['Power of 3 monitor', 'off', 'Accumulation']],
  brief: {
    range: 'Overnight range 20,371–20,448 (77 pt)',
    gap: 'No gap vs prior close',
    moves: 'MGC +0.6% at 06:10 IST, no follow-through',
    cross: 'ES and NQ aligned; DXY flat',
    events: 'CB Consumer Confidence 19:30 IST'
  },
  inTrade: {
    side: 'Long',
    qty: 2,
    entry: 20418.25,
    peakR: 1.4,
    givebackR: 0.6,
    thesis: 'Thesis intact: holding above the 15M zone',
    since: '19:26'
  },
  rules: [['Size cap', '4 per entry', '2/9/2026', 'After an 8-lot day: −$310'], ['Trades per day', '3', '31/8/2026', 'Scalper rulebook pinned'], ['Daily loss tiers', '−$200 / −$300 / −$400', '31/8/2026', 'Tighter scalper tiers'], ['Max hold', '900 s', '31/8/2026', ''], ['Session windows', 'London 13:30–15:00 · NY 19:00–21:00 IST', '22/9/2026', 'DST shift'], ['Cooldown after loss', '10 min', '14/9/2026', 'Revenge re-entry ×4']],
  mind: [['Armed', 'Second loss → stop for the day. Every Wick day this month came after loss #2.'], ['Note', 'I trade better with a 2-trade max.'], ['Armed', 'No trade in the first 5 min of NY.']],
  ladder: [['Rung 1', '2 MNQ', 'until +$500 cushion', '2'], ['Rung 2', '3 MNQ', 'after +$500', '—'], ['Rung 3', '4 MNQ', 'after payout #1', '—']],
  roadmap: [['Stage 1 — One Clean Rep', 'Day 23 of 30', 'Process score ≥ 70 for 10 sessions', 'current'], ['Stage 2 — Size the Winner, Not the Ego', 'locked', '3 weeks with 0 size breaches', 'locked'], ['Stage 3 — Funded Is a Different Sport', 'locked', 'Body or better 15 of 20 sessions', 'locked']],
  week: {
    key: '2026-W43',
    range: '19/10 — 25/10',
    verdict: '3 of 5 days broke a rule. The P&L is not the story; the process is.',
    kpis: [['Net', '$370', 'green'], ['Days', '5', ''], ['Trades', '12', ''], ['Biggest size', '4', ''], ['Clean days', '2/5', 'red'], ['Held fire', '0', '']],
    commit: 'Next week: stop after the second loss, every day.'
  },
  forensics: {
    coverage: '7 of 93 trades have MAE/MFE · 93 have entry + side · 7 have post-exit data',
    rows: [['24/10', '10:42', 'LONG', 2, 60, '4m 10s', 12, 38], ['24/10', '11:15', 'LONG', 2, 120, '9m 02s', 8, 61], ['23/10', '19:08', 'SHORT', 2, -40, '3m 33s', 24, 6], ['23/10', '19:31', 'LONG', 1, 40, '12m 40s', 5, 22]]
  },
  lifetime: {
    accounts: 9,
    days: 61,
    net: -340,
    best: '+$735 (Apex 1, 9/7/2026)'
  },
  hud: 'LIVE · ✓ CLEAR — 2/3 trades · stop −$300 · ratchet −$300 · size 2/4 · vol 0/36 · score 88 · broker 2 = tracked 2'
});
Object.assign(window.PP, {
  // instruments the user watches/trades (futures for beta; forex coming soon)
  instruments: [{
    sym: 'MNQ',
    name: 'Micro Nasdaq-100',
    group: 'futures',
    tick: 0.25,
    pv: 2,
    watch: true
  }, {
    sym: 'MES',
    name: 'Micro S&P 500',
    group: 'futures',
    tick: 0.25,
    pv: 1.25,
    watch: true
  }, {
    sym: 'MGC',
    name: 'Micro Gold',
    group: 'futures',
    tick: 0.1,
    pv: 10,
    watch: true
  }, {
    sym: 'NQ',
    name: 'E-mini Nasdaq-100',
    group: 'futures',
    tick: 0.25,
    pv: 20,
    watch: false
  }, {
    sym: 'ES',
    name: 'E-mini S&P 500',
    group: 'futures',
    tick: 0.25,
    pv: 50,
    watch: false
  }, {
    sym: 'GC',
    name: 'Gold',
    group: 'futures',
    tick: 0.1,
    pv: 100,
    watch: false
  }],
  activeInstrument: 'MNQ',
  assetClass: 'futures',
  // 'forex' is coming soon
  // prop-firm directory — handy reference inside Rules
  firms: [{
    name: 'Apex',
    type: 'futures',
    model: '1-step · EOD trailing DD',
    sizes: '25K–300K',
    payout: '90% first $25k',
    note: 'Trailing threshold freezes once you reach starting balance + drawdown.'
  }, {
    name: 'Topstep',
    type: 'futures',
    model: '1-step Combine · EOD trailing',
    sizes: '50K–150K',
    payout: '100% first $10k',
    note: 'Consistency rule: no single day > 50% of total profit.'
  }, {
    name: 'Tradeify',
    type: 'futures',
    model: 'Instant / 1-step · EOD',
    sizes: '25K–100K',
    payout: '90%',
    note: 'Static and trailing versions.'
  }, {
    name: 'Breakout',
    type: 'futures',
    model: '1-step · intraday DD',
    sizes: '25K–100K',
    payout: '90%',
    note: 'No daily loss limit on some plans.'
  }, {
    name: 'FTMO',
    type: 'forex',
    model: '2-step Challenge+Verification',
    sizes: '$10K–$200K',
    payout: '80–90%',
    note: 'Forex/CFD. Max daily loss 5%, max loss 10%.'
  }, {
    name: 'The Funded Trader',
    type: 'forex',
    model: '1 / 2-step · scaling',
    sizes: '$25K–$400K',
    payout: '80–90%',
    note: 'Forex/CFD. Weekend holding varies by plan.'
  }, {
    name: 'MyForexFunds-style',
    type: 'forex',
    model: 'Rapid / Evaluation',
    sizes: '$10K–$300K',
    payout: 'up to 90%',
    note: 'Forex/CFD. Coming to the app later.'
  }],
  // prop-firm basics every new trader should know
  basics: [['Evaluation', 'A paid test. Hit a profit target without breaching the drawdown or daily-loss limits, and you get a funded account.'], ['Drawdown', 'The floor your balance may never touch. EOD trailing drawdown moves up with your end-of-day balance until it locks at start+buffer; intraday trails live.'], ['Daily loss limit', 'A separate wall that ends your day (not the account) if you lose too much in one session.'], ['Profit target', 'The number that clears the eval, fixed by firm and account size.'], ['Payout', 'Your share of profit on a funded account. Often 80–90%, with a first-withdrawal minimum and a consistency rule.'], ['Consistency rule', 'Many firms void a payout if one day is too large a share of total profit. Steady beats spiky.'], ['Reset', 'Paying to restart a failed eval instead of buying a new one.']],
  // what Jessi can answer about the industry (beyond the running account)
  faq: [['what is an evaluation', 'An evaluation is a paid test from a prop firm. You trade their rules to a profit target without breaching drawdown; pass and you get a funded account. It is the first box in your loop — spend less time here and recover its cost.'], ['what is trailing drawdown', 'End-of-day trailing drawdown moves your floor up with each day\'s closing balance until it locks at your starting balance plus the buffer. Intraday trailing moves live with your peak. It is the wall that kills the account — I keep the cushion to it in front of you all day.'], ['daily loss limit', 'A separate wall from the drawdown. It pauses your day when you lose too much in one session but does not fail the account. On this app it is the day stop in your left panel.'], ['consistency rule', 'Many firms void a payout if a single day is more than ~30–50% of your total profit. It rewards steady days — which is also what Maru rewards.'], ['which firm', 'I stay neutral on firms and never pick one for a commission. The Rules tab lists the common futures and forex firms with their models; partner offers, if any, live only on the labelled Partners shelf.'], ['forex', 'Forex/CFD prop firms (FTMO, The Funded Trader and similar) work on percentage drawdown instead of a dollar trailing threshold. Support is coming to the app — the Accounts tab already lets you see where it will live.'], ['payout', 'A payout is your share of funded profit, usually 80–90%, with a first-withdrawal minimum. Recovery % up top is payouts received against fees spent; at 100% the next account is free.']]
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_snapshots/payoutpartner-2026-10-26/v2-data.js", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/AccountGate.jsx
try { (() => {
function AccountGate({
  onClose
}) {
  const accts = [['Account 1 — $84K EVAL', 's1 · eval · floor $20,422.00'], ['Account 2 — $50K EVAL', 's2 · eval · floor $48,000.00'], ['Account 3 — $100K FUNDED', 's3 · funded · BLOWN']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 50,
      background: 'color-mix(in srgb,var(--bg) 82%,transparent)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 420,
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 14,
      boxShadow: 'var(--shadow-3)',
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 800,
      marginBottom: 14
    }
  }, "Which account are you trading?"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface2)',
      border: '1px solid var(--accent)',
      borderRadius: 10,
      padding: '12px 14px',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700
    }
  }, "Account 1 \u2014 $84K EVAL"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-dim)',
      marginTop: 2
    }
  }, "s1 \xB7 eval \xB7 balance $20,422.50")), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: '100%',
      padding: '11px',
      borderRadius: 9,
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontWeight: 800,
      fontSize: 13,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Confirm \u2014 this is correct"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      margin: '14px 0 6px'
    }
  }, "Or switch account:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, accts.slice(1).map(([a, b]) => /*#__PURE__*/React.createElement("button", {
    key: a,
    onClick: onClose,
    style: {
      textAlign: 'left',
      padding: '9px 12px',
      borderRadius: 9,
      border: '1px solid var(--border)',
      background: 'var(--surface2)',
      color: 'var(--text)',
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, a), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10.5,
      color: 'var(--text-dim)'
    }
  }, b))))));
}
window.AccountGate = AccountGate;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/AccountGate.jsx", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/ChatPanel.jsx
try { (() => {
function ChatPanel({
  messages,
  onSend,
  price
}) {
  const {
    Bubble,
    ChatInput,
    Pill,
    Button
  } = window.RuleframeDesignSystem_c98a07;
  const [v, setV] = React.useState('');
  const [debate, setDebate] = React.useState(true);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);
  const send = t => {
    const x = (t ?? v).trim();
    if (!x) return;
    onSend(x);
    setV('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 16px',
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17,
      fontWeight: 800
    }
  }, "CME"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--border2)'
    }
  }, "|"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 17,
      fontWeight: 800
    }
  }, price), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--border2)'
    }
  }, "|"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      border: '1px solid var(--border)',
      padding: '3px 8px',
      borderRadius: 6
    }
  }, "15M"), /*#__PURE__*/React.createElement(Pill, {
    tone: "pending",
    size: "lg"
  }, "EVAL"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    icon: "\u21BB"
  }, "Refresh"), /*#__PURE__*/React.createElement(Button, {
    active: debate,
    icon: "\u2696",
    onClick: () => setDebate(!debate)
  }, "Debate"), /*#__PURE__*/React.createElement(Button, {
    variant: "cyan",
    icon: "\u26A1"
  }, "Scalper"), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    icon: "\uD83C\uDF99"
  }, "Voice")), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, messages.map((m, i) => /*#__PURE__*/React.createElement(Bubble, {
    key: i,
    role: m.role,
    style: m.role === 'system' ? {
      maxWidth: 600
    } : null
  }, m.text))), /*#__PURE__*/React.createElement(ChatInput, {
    value: v,
    onChange: setV,
    onSend: () => send(),
    hints: ['pre-session', 'analyze', '4H bias', '1H engulf', 'set alert', 'log trade'],
    onHint: h => send(h)
  }));
}
window.ChatPanel = ChatPanel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/ChatPanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/HudBar.jsx
try { (() => {
function HudBar() {
  const inp = {
    width: 62,
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    padding: '4px 7px',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 11
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 46,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px',
      background: 'var(--panel)',
      borderTop: '1px solid var(--border)',
      fontSize: 12,
      color: 'var(--text-mid)',
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--green)'
    }
  }, "\u25CF LIVE \xB7 \u2713 CLEAR \u2014 4/12 trades"), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      minWidth: 0
    }
  }, "Day $326 \xB7 trades 4/12 \xB7 stop \u2212$326 \xB7 RATCHET \u2212$326 (yday +$84) \xB7 size 2/4 \xB7 vol 0/36 \xB7 score 93 \xB7 \u26A0 COUNT broker 0 round trip(s) vs tracked 4"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "size",
    style: inp
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "P&L $",
    style: inp
  }), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      padding: '5px 10px',
      color: 'var(--text-mid)',
      fontWeight: 700,
      fontSize: 11,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Log trade"));
}
window.HudBar = HudBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/HudBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/LeftRail.jsx
try { (() => {
function LeftRail({
  onAction
}) {
  const {
    Card,
    RailRow,
    Pill,
    StatRow,
    Stepper,
    NavButton,
    ProgressBar
  } = window.RuleframeDesignSystem_c98a07;
  const [open, setOpen] = React.useState(null);
  const [cap, setCap] = React.useState(4);
  const t = k => setOpen(open === k ? null : k);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 300,
      flex: 'none',
      background: 'var(--panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 12px 4px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      overflow: 'auto',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Since your last exit",
    edge: "focus",
    radius: 12,
    style: {
      padding: '12px 13px',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.55,
      color: 'var(--text-dim)'
    }
  }, "No reading yet \u2014 either nothing has closed, or price has not moved far enough from your exit to say anything honest."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.55,
      fontWeight: 600,
      marginTop: 6,
      paddingTop: 6,
      borderTop: '1px solid var(--border)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, "Now 20423.00 vs exit 20419.00 = +6.00 pts \xB7 2c +$84 \xB7 4c +$84 (MNQ $4/pt) \xB7 range at 4c +$326 / \u2212$326")), /*#__PURE__*/React.createElement(RailRow, {
    label: "Demo-acct \u2014 $84K eval account",
    value: "$20,422.50",
    sub: "Floor $20,422.00 \xB7 target $20,423.75 \xB7 stop \u2212$326",
    open: open === 'acct',
    onClick: () => t('acct')
  }), /*#__PURE__*/React.createElement(RailRow, {
    label: /*#__PURE__*/React.createElement(React.Fragment, null, "Today ", /*#__PURE__*/React.createElement(Pill, {
      tone: "nogo"
    }, "NO-GO")),
    value: "+$326",
    valueTone: "green",
    sub: "NO-GO \u2717",
    state: "alert",
    open: open === 'today',
    onClick: () => t('today')
  }), /*#__PURE__*/React.createElement(RailRow, {
    label: "No-trade windows",
    value: "clear",
    sub: "Nothing left today \xB7 8 more red later this week",
    open: open === 'news',
    onClick: () => t('news')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 12px 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(NavButton, {
    tone: "hero",
    icon: "\u2713",
    onClick: () => onAction('pre-session')
  }, "Pre-Session Check"), /*#__PURE__*/React.createElement(NavButton, {
    icon: "\u25CE",
    onClick: () => onAction('analyze')
  }, "Full Analysis"), /*#__PURE__*/React.createElement(NavButton, {
    icon: "\u22EF",
    trailing: "\u203A",
    onClick: () => t('more')
  }, "More actions")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 306,
      top: open === 'more' ? 'auto' : 120,
      bottom: open === 'more' ? 14 : 'auto',
      width: 340,
      zIndex: 20,
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 14,
      boxShadow: 'var(--shadow-3)',
      padding: '14px 16px 15px',
      animation: 'rf-fly-in .13s ease-out'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(null),
    "aria-label": "Close",
    style: {
      position: 'absolute',
      right: 10,
      top: 8,
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 16,
      cursor: 'pointer'
    }
  }, "\xD7"), open === 'acct' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 10
    }
  }, "Eval account"), /*#__PURE__*/React.createElement(StatRow, {
    label: "Balance",
    value: "$20,422.50"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "DD Floor",
    value: "$20,422.00"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Target",
    value: "$20,423.75",
    tone: "green",
    pill: true
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Day stop",
    value: "\u2212$326",
    tone: "red",
    pill: true
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    value: 8,
    style: {
      marginTop: 10
    }
  })), open === 'today' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 10
    }
  }, "Today"), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--red)',
      color: 'var(--red)',
      background: 'var(--surface2)',
      borderRadius: 10,
      textAlign: 'center',
      fontWeight: 700,
      padding: 8,
      marginBottom: 10
    }
  }, "NO-GO \u2014 checklist not done"), /*#__PURE__*/React.createElement(StatRow, {
    label: "Day done at",
    value: "$300"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Stops left",
    value: "1"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "P&L",
    value: "+$326",
    tone: "green",
    pill: true
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Trades",
    value: "4 / 12"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Size cap",
    value: /*#__PURE__*/React.createElement(Stepper, {
      value: cap,
      onDec: () => setCap(Math.max(2, cap - 1)),
      onInc: () => setCap(Math.min(6, cap + 1))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      marginTop: 4
    }
  }, "2\u20136 per entry \xB7 6 is the hard ceiling")), open === 'news' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 10
    }
  }, "No-Trade Windows"), [['Wed', 'CPI m/m', '18:00'], ['Wed', 'Core CPI m/m', '18:00'], ['Thu', 'Unemployment Claims', '18:00'], ['Fri', 'FOMC Member Speaks', '22:30']].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8,
      padding: '6px 9px',
      borderRadius: 6,
      fontSize: 11,
      background: 'var(--red-dim)',
      color: 'var(--red)',
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", null, r[0], " \xB7 ", r[1]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10
    }
  }, r[2])))), open === 'more' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 10
    }
  }, "More actions"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, [['★', 'Analyze Good Trade'], ['▤', 'Reconcile with broker export'], ['◱', 'Power of 3 (AMD)'], ['☰', 'Scan Watchlist'], ['📍', 'Mark London Levels'], ['📍', 'Mark NY Levels'], ['🔔', 'Alerts on NY levels'], ['📁', 'End Day & Save']].map(([i, l]) => /*#__PURE__*/React.createElement(NavButton, {
    key: l,
    icon: i
  }, l)), /*#__PURE__*/React.createElement(NavButton, {
    tone: "danger",
    icon: "\u25A0"
  }, "End Session")))));
}
window.LeftRail = LeftRail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/LeftRail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/RightPanel.jsx
try { (() => {
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 10
    }
  }, children);
}
function ChecklistTab() {
  const {
    Card,
    ChoiceChip,
    Pill,
    Button,
    Verdict
  } = window.RuleframeDesignSystem_c98a07;
  const [b, setB] = React.useState({
    gym: 'High',
    sleep: 'OK',
    nap: 'Yes'
  });
  const [sess, setSess] = React.useState('None');
  const [done, setDone] = React.useState(false);
  const grp = (k, opts) => opts.map(([l, tone, ic]) => /*#__PURE__*/React.createElement(ChoiceChip, {
    key: l,
    tone: tone,
    icon: ic,
    selected: b[k] === l,
    onClick: () => setB({
      ...b,
      [k]: l
    })
  }, l));
  const sub = {
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: '.08em',
    color: 'var(--text-dim)',
    marginBottom: 4
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Verdict, {
    tone: "caution",
    icon: "\uD83D\uDD01"
  }, /*#__PURE__*/React.createElement("b", null, "Loop focus (from yesterday's checker):"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400
    }
  }, "ONE direction today. Pick the bias, trade it, and if you are wrong \u2014 you are done, not flipped. \xB7 streak 0/5")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-mid)'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, done ? '5/5' : '0/0'), " confirmed"), /*#__PURE__*/React.createElement(Pill, {
    tone: done ? 'go' : 'nogo',
    size: "md"
  }, done ? 'GO' : 'NO-GO'), /*#__PURE__*/React.createElement(Pill, {
    tone: "pending",
    size: "md"
  }, "\uD83D\uDD25 Day 2"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "light",
    onClick: () => setDone(true)
  }, "\u2713 PRE-TRADE DONE"), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Skip today")), /*#__PURE__*/React.createElement(Card, {
    title: "Body check",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: sub
  }, "Gym today"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, grp('gym', [['High', 'go', '⚡'], ['Low', 'caution'], ['Rest', 'neutral']]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: sub
  }, "Sleep"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, grp('sleep', [['Good', 'go'], ['OK', 'caution'], ['Poor', 'stop']]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: sub
  }, "Nap before NY"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4
    }
  }, grp('nap', [['Yes', 'go', '✓'], ['No', 'neutral', '✗']]))))), /*#__PURE__*/React.createElement(Card, {
    title: "Trading session",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(ChoiceChip, {
    size: "md",
    tone: "london",
    selected: sess === 'London',
    onClick: () => setSess('London')
  }, "London 1:30\u20133:00 PM IST"), /*#__PURE__*/React.createElement(ChoiceChip, {
    size: "md",
    tone: "ny",
    selected: sess === 'NY',
    onClick: () => setSess('NY')
  }, "New York 7:00\u20139:00 PM IST"), /*#__PURE__*/React.createElement(ChoiceChip, {
    size: "md",
    tone: "neutral",
    selected: sess === 'None',
    onClick: () => setSess('None')
  }, "\u2014 None"))), /*#__PURE__*/React.createElement(Card, {
    title: "Today's plan",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, [['Daily bias', 'Conflicted — wait'], ['Max trades', '5'], ['Key levels', 'e.g. PDH 21450, PDL 21210'], ['First news event', 'e.g. CPI 8:30 AM ET']].map(([l, p]) => /*#__PURE__*/React.createElement("label", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: sub
  }, l), /*#__PURE__*/React.createElement("input", {
    placeholder: p,
    style: {
      width: '100%',
      boxSizing: 'border-box',
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 6,
      padding: '7px 9px',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 12
    }
  }))))));
}
function WeekTab() {
  const {
    Card,
    KpiTile,
    DayTile,
    Verdict
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 6,
      border: '1px solid var(--border)',
      background: 'var(--surface2)',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, "\u2039"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '.04em'
    }
  }, "2026-W40"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-dim)'
    }
  }, "28/09 \u2014 04/10 ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 6,
      padding: '1px 6px',
      borderRadius: 4,
      background: 'var(--amber-dim)',
      color: 'var(--amber)'
    }
  }, "In progress"))), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 6,
      border: '1px solid var(--border)',
      background: 'var(--surface2)',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, "\u203A")), /*#__PURE__*/React.createElement(Verdict, {
    tone: "caution"
  }, "2 of 2 days broke rules. The P&L is not the story; the process is."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6,1fr)',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(KpiTile, {
    label: "Net",
    value: "$326",
    tone: "green"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Trading days",
    value: "2"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Trades",
    value: "11"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Biggest size",
    value: "5",
    tone: "red"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Clean days",
    value: "0/2",
    tone: "red"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Held fire",
    value: "0"
  })), /*#__PURE__*/React.createElement(Card, {
    title: "The account \u2014 bigger picture",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 22,
      background: 'var(--surface3)',
      borderRadius: 4,
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-mid)',
      marginBottom: 10
    }
  }, "\u25A0 Week used $4 (0%) of $1,240 total allowance"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(KpiTile, {
    align: "left",
    label: "Drawdown allowance",
    value: "$1,240",
    sub: "The entire life of this account."
  }), /*#__PURE__*/React.createElement(KpiTile, {
    align: "left",
    label: "Profit target",
    value: "$1,240",
    sub: "This week moved it 6.7%."
  }), /*#__PURE__*/React.createElement(KpiTile, {
    align: "left",
    label: "Min trading days",
    value: "3",
    sub: "Traded 2 this week."
  }))), /*#__PURE__*/React.createElement(Card, {
    title: "The week, day by day",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(DayTile, {
    dow: "Mon",
    date: "28/09",
    pnl: "$84",
    meta: "8t \xB7 max 5",
    breaches: "7 breaches",
    check: "GO",
    result: "green"
  }), /*#__PURE__*/React.createElement(DayTile, {
    dow: "Tue",
    date: "29/09",
    pnl: "$326",
    meta: "3t \xB7 max 2",
    breaches: "2 breaches",
    check: "GO",
    result: "green"
  }), ['Wed 30/09', 'Thu 01/10', 'Fri 02/10', 'Sat 03/10', 'Sun 04/10'].map(d => {
    const [a, b] = d.split(' ');
    return /*#__PURE__*/React.createElement(DayTile, {
      key: a,
      dow: a,
      date: b,
      result: "future"
    });
  }))), /*#__PURE__*/React.createElement(Card, {
    title: "Money \xD7 process",
    radius: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-dim)',
      lineHeight: 1.5,
      marginBottom: 10
    }
  }, "A day is only repeatable if it made money ", /*#__PURE__*/React.createElement("i", null, "and"), " kept the rules. Splitting them is the point."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 6
    }
  }, [['Earned it', '0', 'Green, rules intact. Copy these.', 'var(--green)', .45], ['Got away with it', '2', 'Green, rules broken. Luck, not edge.', 'var(--amber)', 1], ['Cost of doing business', '0', 'Red, rules intact.', 'var(--text-mid)', .45], ['Self-inflicted', '0', 'Red, rules broken.', 'var(--red)', .45]].map(([t, n, s, c, o]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      padding: '9px 10px',
      borderRadius: 6,
      border: '1px solid ' + (o === 1 ? c : 'var(--border)'),
      background: o === 1 ? 'var(--amber-dim)' : 'var(--surface2)',
      opacity: o
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      color: c
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: c,
      lineHeight: 1.1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'var(--text-dim)',
      marginTop: 4
    }
  }, s))))));
}
function ForensicsTab() {
  const {
    Card,
    ProgressBar,
    Segmented
  } = window.RuleframeDesignSystem_c98a07;
  const [f, setF] = React.useState('all');
  const rows = [['2026-09-21', '12:59', 'LONG', 1, '$4', '50h 16m'], ['2026-09-21', '13:53', 'LONG', 4, '$4', '31h 40m'], ['2026-09-21', '14:02', 'LONG', 4, '$84', '5h 50m'], ['2026-09-21', '14:52', 'LONG', 4, '$326', '107h 46m'], ['2026-09-21', '19:22', 'LONG', 2, '$84', '13h 20m'], ['2026-09-21', '19:24', 'LONG', 2, '−$84', '3h 3m'], ['2026-09-22', '11:43', 'SHORT', 1, '$4', '160h 33m'], ['2026-09-22', '12:44', 'SHORT', 4, '−$84', '161h 6m'], ['2026-09-22', '13:59', 'SHORT', 2, '$84', '71h 23m']];
  const th = {
    textAlign: 'left',
    padding: '7px 8px',
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--text)',
    borderBottom: '1px solid var(--border)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    radius: 12,
    style: {
      borderColor: 'var(--amber)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginBottom: 8
    }
  }, "Measurement coverage"), /*#__PURE__*/React.createElement(ProgressBar, {
    value: 8
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.55,
      marginTop: 8
    }
  }, "7 of 93 trades have MAE/MFE \xB7 93 have entry price + side \xB7 7 have post-exit data \xB7 2 carry a playbook"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      lineHeight: 1.55,
      color: 'var(--text-mid)',
      marginTop: 6
    }
  }, "Averages below use only those rows; the rest are excluded, never counted as zero.")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "Every trade"), /*#__PURE__*/React.createElement(Segmented, {
    size: "sm",
    tone: "light",
    options: [{
      value: 'all',
      label: 'All (93)'
    }, {
      value: 'm',
      label: 'Measured (7)'
    }, {
      value: 'n',
      label: 'Not yet measured (86)'
    }],
    value: f,
    onChange: setF,
    style: {
      alignSelf: 'flex-start'
    }
  }), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12,
      fontFamily: 'var(--font-ui)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: 'var(--surface)'
    }
  }, ['Day', 'In', 'Side', 'Size', 'P&L', 'Hold', 'MAE'].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      ...th,
      textAlign: ['Size', 'P&L', 'Hold'].includes(h) ? 'right' : 'left'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, r.map((c, j) => /*#__PURE__*/React.createElement("td", {
    key: j,
    style: {
      padding: '7px 8px',
      textAlign: j >= 3 ? 'right' : 'left',
      color: j === 4 ? String(c).startsWith('−') ? 'var(--red)' : 'var(--green)' : 'var(--text)'
    }
  }, c)), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 8px',
      color: 'var(--text-dim)'
    }
  }, "\u2014"))))));
}
function RightPanel({
  tab,
  setTab
}) {
  const {
    Tabs
  } = window.RuleframeDesignSystem_c98a07;
  const tabs = ['Analysis', 'Checklist', 'Journal', 'Brief', 'Forensics', 'Week', 'Insights', 'Alignment', 'Ladder', 'Rules', 'Roadmap', 'Lifetime', 'Cost'];
  const live = {
    Checklist: ChecklistTab,
    Week: WeekTab,
    Forensics: ForensicsTab
  }[tab];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 480,
      flex: 'none',
      background: 'var(--panel)',
      borderLeft: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: tabs,
    value: tab,
    onChange: setTab
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 14
    }
  }, live ? React.createElement(live) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-dim)',
      padding: '40px 10px',
      textAlign: 'center',
      lineHeight: 1.6
    }
  }, "The ", tab, " panel is not recreated in this kit.", /*#__PURE__*/React.createElement("br", null), "Try Checklist, Forensics or Week.")));
}
window.RightPanel = RightPanel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/RightPanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/copilot-desktop/Titlebar.jsx
try { (() => {
function Titlebar({
  onAccount,
  stage,
  setStage,
  size,
  setSize,
  who,
  setWho,
  killed,
  setKilled,
  clock
}) {
  const {
    Segmented,
    StatusChip,
    Button
  } = window.RuleframeDesignSystem_c98a07;
  const chip = {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '3px 10px',
    borderRadius: 11,
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--text-dim)',
    whiteSpace: 'nowrap',
    cursor: 'pointer'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      flex: 'none',
      background: 'var(--panel)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 14,
      letterSpacing: .5,
      lineHeight: 1.05,
      textTransform: 'uppercase'
    }
  }, "TRADING", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "CO-PILOT")), /*#__PURE__*/React.createElement(Segmented, {
    tone: "amber",
    options: ['EVAL', 'FUNDED'],
    value: stage,
    onChange: setStage
  }), /*#__PURE__*/React.createElement(Segmented, {
    options: ['50K', '100K', '150K'],
    value: size,
    onChange: setSize
  }), /*#__PURE__*/React.createElement(Segmented, {
    tone: "light",
    size: "sm",
    options: ['YOU', 'ASSIST'],
    value: who,
    onChange: setWho
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      color: 'var(--text-dim)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--green)',
      boxShadow: '0 0 6px var(--green)'
    }
  }), "TradingView connected"), /*#__PURE__*/React.createElement(StatusChip, {
    state: "armed"
  }, "Size guard: ARMED \xB7 cap 4 \xB7 flat"), /*#__PURE__*/React.createElement("span", {
    style: chip
  }, "Plan \xB7 open Today"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-dim)',
      lineHeight: 1.3,
      textAlign: 'right'
    }
  }, clock, " IST", /*#__PURE__*/React.createElement("br", null), "\u25CF NY LIVE"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: killed ? 'amber' : 'danger',
    icon: killed ? '↻' : '🛑',
    onClick: () => setKilled(!killed)
  }, killed ? 'Reconnect TradingView' : 'Kill TradingView'), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "\u21C4",
    onClick: onAccount
  }, "Account"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "\u2699"
  }, "Settings"));
}
window.Titlebar = Titlebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/copilot-desktop/Titlebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/AccountPicker.jsx
try { (() => {
function AccountPicker({
  onPick,
  onClose
}) {
  const {
    Pill
  } = window.RuleframeDesignSystem_c98a07;
  const [rows, setRows] = React.useState(PP.accounts);
  const vis = rows.filter(r => r.stage !== 'BREACHED' || r.idle);
  const th = {
    textAlign: 'left',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '.08em',
    textTransform: 'uppercase',
    color: 'var(--text-dim)',
    padding: '8px 10px',
    borderBottom: '1px solid var(--border)'
  };
  const td = {
    padding: '10px',
    borderBottom: '1px solid var(--border)',
    fontSize: 13,
    verticalAlign: 'middle'
  };
  const sel = {
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-tile)',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 12,
    padding: '4px 6px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 50,
      background: 'color-mix(in srgb,var(--bg) 80%,transparent)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 820,
      maxWidth: '94%',
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      padding: '20px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(H, {
    size: 22
  }, "Choose your account"), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Slot', 'Name', 'Size', 'Stage', 'Balance', 'Last traded', ''].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: th
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, vis.map(r => {
    const br = r.stage === 'BREACHED';
    return /*#__PURE__*/React.createElement("tr", {
      key: r.slot,
      style: {
        opacity: br ? .75 : 1
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-dim)'
      }
    }, r.slot), /*#__PURE__*/React.createElement("td", {
      style: td
    }, r.name ? /*#__PURE__*/React.createElement("b", {
      style: {
        fontWeight: 600
      }
    }, r.name) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-dim)',
        fontStyle: 'italic'
      }
    }, "empty")), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("select", {
      style: sel,
      defaultValue: r.size,
      disabled: br
    }, /*#__PURE__*/React.createElement("option", null, "50K"), /*#__PURE__*/React.createElement("option", null, "100K"), /*#__PURE__*/React.createElement("option", null, "150K"))), /*#__PURE__*/React.createElement("td", {
      style: td
    }, br ? /*#__PURE__*/React.createElement(Pill, {
      tone: "nogo",
      size: "md"
    }, "BREACHED") : /*#__PURE__*/React.createElement("select", {
      style: sel,
      defaultValue: r.stage
    }, /*#__PURE__*/React.createElement("option", null, "EVAL"), /*#__PURE__*/React.createElement("option", null, "FUNDED"))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'var(--font-mono)'
      }
    }, r.balance ? fmt(r.balance) : '—'), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontSize: 12,
        color: 'var(--text-mid)'
      }
    }, r.last || '—', r.idle && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-dim)'
      }
    }, "\xB7 ", r.idle)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => !br && onPick(r),
      style: {
        fontFamily: 'inherit',
        fontSize: 12,
        fontWeight: 700,
        padding: '6px 12px',
        borderRadius: 'var(--radius-btn)',
        border: '1px solid ' + (r.cta === 'Continue' ? 'var(--accent)' : 'var(--border)'),
        background: r.cta === 'Continue' ? 'var(--accent)' : 'var(--surface2)',
        color: r.cta === 'Continue' ? 'var(--accent-active-text)' : 'var(--text)',
        cursor: 'pointer',
        whiteSpace: 'nowrap'
      },
      onDoubleClick: () => br && setRows(rows.map(x => x.slot === r.slot ? {
        ...x,
        idle: null
      } : x))
    }, r.cta)));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
      fontSize: 12,
      color: 'var(--text-dim)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "2 breached accounts hidden (moved to Cost)"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRows(PP.accounts),
    style: {
      fontFamily: 'inherit',
      fontSize: 12,
      background: 'none',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-btn)',
      color: 'var(--text-mid)',
      padding: '5px 11px',
      cursor: 'pointer'
    }
  }, "Rebuild list"))));
}
window.AccountPicker = AccountPicker;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/AccountPicker.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/Clean.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Clean workspace — 3 tabs (Today · Review · Accounts). Reuses data + chart helpers from the original kit.
const cl = {
  sec: {
    padding: '22px 0',
    borderBottom: '1px solid var(--border)'
  },
  h: {
    fontFamily: 'var(--font-display)',
    fontWeight: 'var(--display-weight)',
    letterSpacing: 'var(--display-tracking)',
    fontSize: 17,
    margin: 0,
    color: 'var(--text)'
  },
  sub: {
    fontSize: 12.5,
    color: 'var(--text-dim)',
    marginTop: 3
  },
  k: {
    fontSize: 11.5,
    color: 'var(--text-dim)'
  },
  num: {
    fontFamily: 'var(--font-mono)',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 600
  },
  quiet: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: 'var(--text-mid)',
    fontFamily: 'inherit',
    fontSize: 12.5,
    cursor: 'pointer',
    textDecoration: 'underline',
    textDecorationColor: 'var(--border2)',
    textUnderlineOffset: 3
  }
};
const pc = v => v > 0 ? 'var(--green)' : v < 0 ? 'var(--red)' : 'var(--text-dim)';
function Sec({
  title,
  sub,
  aside,
  children,
  last
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...cl.sec,
      ...(last ? {
        borderBottom: 'none'
      } : {})
    }
  }, (title || aside) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("h3", {
    style: cl.h
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: cl.sub
  }, sub)), aside), children);
}
function Figure({
  label,
  value,
  color,
  size = 20
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.num,
      fontSize: size,
      color: color || 'var(--text)',
      marginTop: 2,
      whiteSpace: 'nowrap'
    }
  }, value));
}

/* ── Left panel ─────────────────────────────────────────────── */
function CleanLeft({
  acct,
  state,
  today,
  onEndSession,
  onEndDay
}) {
  const terms = PP.terms[acct.size] || PP.terms['50K'];
  const breached = state === 'breached',
    empty = state === 'empty';
  const bal = empty ? terms.start : state === 'near' ? 48730 : breached ? 47960 : acct.balance;
  const floor = empty ? terms.start - 2000 : 48420,
    cushion = bal - floor;
  const tone = breached ? 'var(--red)' : cushion < 500 ? 'var(--amber)' : 'var(--text)';
  const used = Math.max(0, Math.min(100, (1 - cushion / 2000) * 100));
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 290,
      flex: 'none',
      background: 'var(--panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '22px 20px 18px',
      overflow: 'auto',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, "Cushion to floor"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.num,
      fontSize: 34,
      lineHeight: 1.1,
      color: tone,
      marginTop: 2
    }
  }, state === 'loading' ? '—' : fmt(Math.max(cushion, 0))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      background: 'var(--surface3)',
      borderRadius: 4,
      marginTop: 12,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 100 - used + '%',
      height: '100%',
      background: breached ? 'var(--red)' : cushion < 500 ? 'var(--amber)' : 'var(--green)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.k,
      marginTop: 6
    }
  }, breached ? 'Breached · read-only' : cushion < 500 ? 'Close to floor · smallest size' : 'of $2,000 EOD drawdown'), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: '22px 0 0',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      rowGap: 9,
      fontSize: 13
    }
  }, [['Balance', fmt(bal)], ['Floor', fmt(floor)], ['Target', fmt(terms.target)], ['Day cap', fmt(terms.dayCap)]].map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      color: 'var(--text-mid)'
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      ...cl.num,
      fontWeight: 500
    }
  }, v)))), state === 'corrected' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      fontSize: 11.5,
      color: 'var(--text-mid)',
      lineHeight: 1.45
    }
  }, "\u270E Balance corrected from the ledger ($50,460 \u2192 $50,420)."), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)',
      margin: '22px 0 0',
      paddingTop: 18,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: empty ? 0 : today.pnl,
    peak: empty ? 0 : today.peak,
    trough: empty ? 0 : today.trough,
    height: 72,
    elder: empty,
    live: !empty
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, "Today"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.num,
      fontSize: 20,
      color: empty ? 'var(--text-dim)' : pc(today.pnl)
    }
  }, empty ? '$0' : fmtS(today.pnl)), /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, empty ? 'No trades yet' : today.n + ' trades · ' + (maruForm({
    ...today,
    giveback: today.peak - today.pnl,
    over: 0,
    revenge: 0,
    disc: 88
  }) === 'wick' ? 'Wick' : 'Body') + ' so far'))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    disabled: breached,
    onClick: onEndSession,
    style: {
      height: 40,
      flexShrink: 0,
      marginTop: 16,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontFamily: 'inherit',
      fontWeight: 600,
      fontSize: 13,
      cursor: 'pointer',
      opacity: breached ? .4 : 1
    }
  }, "End session"), /*#__PURE__*/React.createElement("button", {
    disabled: breached,
    onClick: onEndDay,
    style: {
      ...cl.quiet,
      flexShrink: 0,
      marginTop: 12,
      alignSelf: 'center',
      opacity: breached ? .4 : 1
    }
  }, "\uD83D\uDCC1 End day & save snapshot"));
}

/* ── Today ──────────────────────────────────────────────────── */
function TodayTab({
  state
}) {
  const [chk, setChk] = React.useState({
    zones: true,
    max: true,
    review: false
  });
  const [open, setOpen] = React.useState(null);
  const done = Object.values(chk).filter(Boolean).length;
  if (state === 'empty') return /*#__PURE__*/React.createElement(EmptyState, {
    title: "Your first session starts here",
    body: "Mark your zones, set a max-trade number, then trade. Maru draws himself from what happens."
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Sec, {
    title: "Friday 24/10/2026",
    sub: "NY session open \xB7 19:00\u201321:00 IST",
    aside: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: 'var(--text-mid)'
      }
    }, "Stage 1 \xB7 day 23 of 30")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Daily bias",
    value: "Conflicted \u2014 wait",
    size: 15
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "PDH / PDL",
    value: "21,450 / 21,210",
    size: 15
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Max trades",
    value: "3",
    size: 15
  }))), /*#__PURE__*/React.createElement(Sec, {
    title: "Before you trade",
    aside: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: done === 3 ? 'var(--green)' : 'var(--text-dim)'
      }
    }, done, " of 3")
  }, [['zones', 'Pre-marked zones on 1H and 15M'], ['max', 'Max trades set'], ['review', 'End-day review written']].map(([k, l]) => /*#__PURE__*/React.createElement("label", {
    key: k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '7px 0',
      fontSize: 13.5,
      cursor: 'pointer',
      color: chk[k] ? 'var(--text-dim)' : 'var(--text)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: chk[k],
    onChange: () => setChk({
      ...chk,
      [k]: !chk[k]
    }),
    style: {
      accentColor: 'var(--accent)',
      width: 16,
      height: 16,
      margin: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: chk[k] ? 'line-through' : 'none',
      textDecorationColor: 'var(--border2)'
    }
  }, l)))), /*#__PURE__*/React.createElement(Sec, {
    title: "Trades",
    sub: "Tap a trade to see what holding longer would have done",
    last: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid'
    }
  }, PP.trades.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: i ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? null : i),
    style: {
      display: 'grid',
      gridTemplateColumns: '64px 1fr auto 16px',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      padding: '11px 0',
      background: 'none',
      border: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13.5,
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...cl.num,
      fontWeight: 400,
      color: 'var(--text-dim)'
    }
  }, t.t), /*#__PURE__*/React.createElement("span", null, t.side, " ", t.qty, " ", t.sym), /*#__PURE__*/React.createElement("span", {
    style: {
      ...cl.num,
      color: pc(t.pnl)
    }
  }, fmtS(t.pnl)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      transform: open === i ? 'rotate(90deg)' : 'none',
      transition: 'transform .15s'
    }
  }, "\u203A")), open === i && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 12,
      padding: '2px 0 14px 76px'
    }
  }, [['+5 min', 'h5'], ['+2 h', 'h2'], ['To EOD', 'eod']].map(([l, k]) => /*#__PURE__*/React.createElement(Figure, {
    key: k,
    label: 'If held ' + l,
    value: fmtS(t[k]),
    color: pc(t[k]),
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1',
      ...cl.k
    }
  }, t.h5 > t.pnl ? 'Exited early on a winner.' : 'Exit was right.', t.h2 < 0 ? ' Holding 2 h risked the trailing drawdown.' : ''))))), /*#__PURE__*/React.createElement("button", {
    style: {
      ...cl.quiet,
      marginTop: 10
    }
  }, "\uFF0B Import broker CSV")));
}

/* ── Review ─────────────────────────────────────────────────── */
function ReviewTab({
  state
}) {
  const [view, setView] = React.useState('calendar');
  const [open, setOpen] = React.useState(0);
  const [forms, setForms] = React.useState(false);
  if (state === 'empty') return /*#__PURE__*/React.createElement(EmptyState, {
    title: "Nothing to review yet",
    body: "Your calendar, Marus and patterns appear after the first logged session."
  });
  const days = PP.days,
    wins = days.filter(d => d.pnl > 0),
    loss = days.filter(d => d.pnl < 0);
  const net = days.reduce((a, d) => a + d.pnl, 0),
    gw = wins.reduce((a, d) => a + d.pnl, 0),
    gl = -loss.reduce((a, d) => a + d.pnl, 0);
  const seg = v => ({
    fontFamily: 'inherit',
    fontSize: 12,
    padding: '5px 12px',
    border: 'none',
    borderRadius: 'var(--radius-btn)',
    background: view === v ? 'var(--surface)' : 'transparent',
    color: view === v ? 'var(--text)' : 'var(--text-dim)',
    boxShadow: view === v ? '0 0 0 1px var(--border)' : 'none',
    cursor: 'pointer'
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Sec, {
    title: "October 2026",
    sub: days.length + ' sessions'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Net P&L",
    value: fmtS(net),
    color: pc(net),
    size: 22
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Win rate",
    value: Math.round(wins.length / days.length * 100) + '%',
    size: 22
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Profit factor",
    value: (gw / gl).toFixed(2),
    size: 22
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Green days",
    value: wins.length + ' / ' + days.length,
    size: 22
  }))), /*#__PURE__*/React.createElement(Sec, {
    title: "Month",
    aside: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        padding: 2,
        background: 'var(--surface2)',
        borderRadius: 'var(--radius-btn)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: seg('calendar'),
      onClick: () => setView('calendar')
    }, "Calendar"), /*#__PURE__*/React.createElement("button", {
      style: seg('maru'),
      onClick: () => setView('maru')
    }, "Marus"), /*#__PURE__*/React.createElement("button", {
      style: seg('equity'),
      onClick: () => setView('equity')
    }, "Equity"))
  }, view === 'calendar' && /*#__PURE__*/React.createElement(Calendar, {
    days: days
  }), view === 'maru' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      overflowX: 'auto'
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 80,
    eyes: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      color: 'var(--text-dim)',
      marginTop: 3
    }
  }, d.d.split('/')[0])))), view === 'equity' && /*#__PURE__*/React.createElement(Equity, {
    days: days
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      fontSize: 13,
      lineHeight: 1.55,
      color: 'var(--text-mid)'
    }
  }, "Pattern: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)',
      fontWeight: 600
    }
  }, "3 Wick days in 18"), ", all after a second loss. Body days follow a 2-trade max. ", /*#__PURE__*/React.createElement("button", {
    onClick: () => setForms(!forms),
    style: cl.quiet
  }, forms ? 'Hide' : 'What do the forms mean?')), forms && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 16,
      marginTop: 16
    }
  }, MARU_FORMS.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, _extends({}, f.day, {
    height: 60
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, f.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)',
      lineHeight: 1.45
    }
  }, f.meaning)))))), /*#__PURE__*/React.createElement(Sec, {
    title: "Journal",
    sub: "Newest first",
    last: true
  }, [...days].reverse().slice(0, 5).map((d, i) => /*#__PURE__*/React.createElement(JournalEntry, {
    key: d.d,
    d: d,
    open: open === i,
    onToggle: () => setOpen(open === i ? -1 : i)
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      ...cl.quiet,
      marginTop: 12
    }
  }, "Show all 18 days")));
}

/* ── Accounts ───────────────────────────────────────────────── */
function AccountsTab({
  state
}) {
  const f = PP.family,
    rep = repaidIds(),
    r = recovery(),
    g = PP.gate;
  const [sel, setSel] = React.useState(null);
  const [ledger, setLedger] = React.useState(false);
  const all = [...f.elders.map(e => ({
    ...e,
    role: 'Elder'
  })), {
    ...f.maru,
    role: 'Maru'
  }, ...f.children.map(c => ({
    ...c,
    role: 'Child'
  }))];
  const cur = all.find(a => a.id === sel);
  const node = (a, h) => /*#__PURE__*/React.createElement("button", {
    key: a.id,
    onClick: () => setSel(sel === a.id ? null : a.id),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      background: 'none',
      border: 'none',
      padding: '6px 8px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'var(--text)',
      outline: sel === a.id ? '1px solid var(--border2)' : 'none',
      borderRadius: 'var(--radius-tile)'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: a.best.pnl,
    peak: a.best.peak,
    trough: a.best.trough,
    height: h,
    elder: a.role === 'Elder',
    fill: rep.has(a.id) ? 'solid' : 'hollow',
    eyes: a.role !== 'Elder'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: a.role === 'Maru' ? 600 : 400,
      color: a.role === 'Elder' ? 'var(--text-dim)' : 'var(--text)'
    }
  }, a.name));
  const gateOpen = r.pct >= 100 || g.bodyStreak >= g.need;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Sec, {
    title: "Recovery",
    sub: "Payouts received \xF7 fees spent, all accounts"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 48,
      lineHeight: 1
    }
  }, r.pct, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)'
    }
  }, fmt(r.pay), " of ", fmt(r.fees), " \xB7 ", fmt(r.fees - r.pay), " until the next account is free")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      background: 'var(--surface3)',
      borderRadius: 6,
      marginTop: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: r.pct + '%',
      height: '100%',
      background: 'var(--accent)'
    }
  }))), /*#__PURE__*/React.createElement(Sec, {
    title: "The family",
    sub: "Elders at their best day \xB7 Maru live \xB7 children paid by payouts"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      gap: 4,
      flexWrap: 'wrap'
    }
  }, f.elders.map(e => node({
    ...e,
    role: 'Elder'
  }, 58)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18
    }
  }), node({
    ...f.maru,
    role: 'Maru'
  }, 104), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 60,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), f.children.map(c => node({
    ...c,
    role: 'Child'
  }, 70)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      padding: '6px 8px'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: 120,
    peak: 140,
    trough: -10,
    height: 70,
    fill: "dashed"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-dim)'
    }
  }, "Next"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 18,
      marginTop: 12,
      ...cl.k
    }
  }, /*#__PURE__*/React.createElement("span", null, "solid \xB7 fee repaid"), /*#__PURE__*/React.createElement("span", null, "hollow \xB7 not yet"), /*#__PURE__*/React.createElement("span", null, "dashed \xB7 not born")), cur && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: '14px 16px',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-card)',
      fontSize: 13,
      lineHeight: 1.55
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, cur.name), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "\xB7 ", cur.role, cur.breached ? ' · breached ' + cur.breached : '', cur.since ? ' · funded since ' + cur.since : ''), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mid)'
    }
  }, "Best day ", fmtS(cur.best.pnl), ". ", cur.lesson ? /*#__PURE__*/React.createElement(React.Fragment, null, "Lesson: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text)'
    }
  }, cur.lesson)) : cur.paidBy ? 'Born from ' + cur.paidBy + '. Starts with every Elder lesson.' : 'Today he is the candle in your left panel.'))), /*#__PURE__*/React.createElement(Sec, {
    title: "Next account",
    sub: gateOpen ? 'Earned' : 'Not earned yet. Either gate opens it.'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, "Recovery reaches 100%"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.num,
      fontSize: 15,
      marginTop: 4
    }
  }, r.pct, "%")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: cl.k
  }, "10 sessions at Body or better"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 7
    }
  }, Array.from({
    length: g.need
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 6,
      borderRadius: 3,
      background: i < g.bodyStreak ? 'var(--green)' : 'var(--surface3)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.k,
      marginTop: 4
    }
  }, g.bodyStreak, " of ", g.need)))), /*#__PURE__*/React.createElement(Sec, {
    title: "Costs and payouts",
    aside: /*#__PURE__*/React.createElement("button", {
      onClick: () => setLedger(!ledger),
      style: cl.quiet
    }, ledger ? 'Hide ledger' : 'Show ledger (' + PP.cost.length + ')')
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Spent on evals",
    value: fmt(r.fees)
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Payouts",
    value: fmt(r.pay),
    color: "var(--green)"
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Payout split",
    value: PP.split.recover + ' / ' + PP.split.next + ' / ' + PP.split.you,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cl.k,
      marginTop: 6
    }
  }, "Split = Recover / Next / You. A child is only born from the Next pot."), ledger && /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12.5,
      marginTop: 14,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("tbody", null, PP.cost.map((c, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '8px 0',
      color: 'var(--text-dim)'
    }
  }, c.d), /*#__PURE__*/React.createElement("td", null, c.firm, " \xB7 ", c.acct), /*#__PURE__*/React.createElement("td", null, c.size), /*#__PURE__*/React.createElement("td", {
    style: cl.num
  }, fmt(c.fee)), /*#__PURE__*/React.createElement("td", {
    style: {
      color: 'var(--text-dim)'
    }
  }, c.funded_by === 'own' ? 'own cash' : 'payout'), /*#__PURE__*/React.createElement("td", {
    style: {
      color: c.status === 'blown' ? 'var(--text-dim)' : 'var(--text)'
    }
  }, c.status)))))), state !== 'breached' && /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 22
    }
  }, /*#__PURE__*/React.createElement(PartnersShelf, null)));
}

/* ── Jessi (two placements) ─────────────────────────────────── */
const JT = {
  coach: 'var(--accent)',
  warn: 'var(--red)',
  fix: 'var(--text-dim)'
};
function JessiMsg({
  m,
  onSend
}) {
  if (m.role === 'user') return /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      alignSelf: 'flex-end',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-bubble)',
      padding: '8px 12px',
      fontSize: 13,
      maxWidth: '85%'
    }
  }, m.text);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      display: 'grid',
      gridTemplateColumns: '6px 1fr',
      gap: 10,
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: JT[m.type || 'coach'],
      marginTop: 7
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55,
      color: m.type === 'fix' ? 'var(--text-dim)' : 'var(--text)'
    }
  }, m.type === 'warn' && /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--red)',
      fontWeight: 600
    }
  }, "Rule break \xB7 "), m.text), m.replies && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 8
    }
  }, m.replies.map(r => /*#__PURE__*/React.createElement("button", {
    key: r,
    onClick: () => onSend(r),
    style: {
      whiteSpace: 'nowrap',
      fontFamily: 'inherit',
      fontSize: 12,
      padding: '5px 12px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid var(--border2)',
      background: 'transparent',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, r)))));
}
function JessiInput({
  onSend
}) {
  const [v, setV] = React.useState('');
  const s = () => {
    if (v.trim()) {
      onSend(v.trim());
      setV('');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-bubble)',
      padding: '4px 4px 4px 14px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: v,
    onChange: e => setV(e.target.value),
    onKeyDown: e => e.key === 'Enter' && s(),
    placeholder: "Ask Jessi\u2026",
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13,
      height: 30
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: s,
    "aria-label": "Send",
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      cursor: 'pointer'
    }
  }, "\u2191"));
}
function JessiColumn({
  msgs,
  onSend
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = 1e6;
  }, [msgs]);
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 320,
      flex: 'none',
      borderLeft: '1px solid var(--border)',
      background: 'var(--panel)',
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 18px 10px',
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: cl.h
  }, "Jessi"), /*#__PURE__*/React.createElement("span", {
    style: cl.k
  }, "your coach")), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '6px 18px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement(JessiMsg, {
    key: i,
    m: m,
    onSend: onSend
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 14px 14px'
    }
  }, /*#__PURE__*/React.createElement(JessiInput, {
    onSend: onSend
  })));
}
function JessiDock({
  msgs,
  onSend
}) {
  const [open, setOpen] = React.useState(false);
  const last = [...msgs].reverse().find(m => m.role !== 'user');
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = 1e6;
  }, [msgs, open]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      borderTop: '1px solid var(--border)',
      background: 'var(--panel)'
    }
  }, open && /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      maxHeight: 'min(260px,30vh)',
      overflow: 'auto',
      padding: '16px 24px 4px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      maxWidth: 760,
      margin: '0 auto'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement(JessiMsg, {
    key: i,
    m: m,
    onSend: onSend
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '10px 24px',
      maxWidth: 760 + 48,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--text)',
      fontFamily: 'inherit',
      minWidth: 0,
      flex: '0 1 46%'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: JT[last.type || 'coach'],
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Jessi"), !open && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-mid)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, last.text), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      fontSize: 11
    }
  }, open ? '▾' : '▸')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement(JessiInput, {
    onSend: t => {
      onSend(t);
      setOpen(true);
    }
  }))));
}
Object.assign(window, {
  CleanLeft,
  TodayTab,
  ReviewTab,
  AccountsTab,
  JessiColumn,
  JessiDock,
  Sec,
  Figure,
  cl,
  pc,
  JessiMsg,
  JessiInput,
  JT
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/Clean.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/Maru.jsx
try { (() => {
// Maru is seen, Jessi is heard. Shape comes only from the data. Spec: references/maru-and-his-family.md
// Three forms, recalculated every session, never banked.
function maruForm(d) {
  if (!d || !d.n) return null;
  const wick = d.giveback > 0.5 * Math.max(d.peak, 0) || d.over > 0 || d.revenge > 1;
  if (wick) return 'wick';
  if (d.disc >= 85 && d.giveback === 0 && d.revenge === 0) return 'marubozu';
  return 'body';
}
const MARU_FORMS = [{
  id: 'wick',
  name: 'Wick',
  rule: 'Any of',
  gate: 'giveback > 0.5 × peak · over > 0 · revenge > 1',
  meaning: 'You gave back most of what you had, or broke a rule. Profit doesn’t save a Wick day.',
  day: {
    pnl: -40,
    peak: 200,
    trough: -60
  }
}, {
  id: 'body',
  name: 'Body',
  rule: 'All of',
  gate: 'over == 0 · revenge ≤ 1 · giveback ≤ 0.5 × peak',
  meaning: 'Inside your size, didn’t chase, kept most of what the day gave. A small red day can be a Body.',
  day: {
    pnl: 150,
    peak: 185,
    trough: -25
  }
}, {
  id: 'marubozu',
  name: 'Marubozu',
  rule: 'All of',
  gate: 'Body · disc ≥ 85 · giveback == 0 · revenge == 0',
  meaning: 'No wicks. Took what the session offered and returned none. The cleanest day, not the biggest.',
  day: {
    pnl: 200,
    peak: 200,
    trough: 0
  }
}];
// fill: solid (repaid / normal) · hollow (fee not yet repaid) · dashed (not born yet)
function Maru({
  pnl = 0,
  peak,
  trough,
  height = 120,
  width,
  eyes = true,
  elder = false,
  fill = 'solid',
  live = false,
  title
}) {
  const hi = Math.max(peak ?? pnl, pnl, 0),
    lo = Math.min(trough ?? Math.min(pnl, 0), pnl, 0);
  const range = Math.max(hi - lo, 1);
  const W = width || Math.round(height * 0.42),
    pad = 6,
    H = height,
    inner = H - pad * 2;
  const y = v => pad + (hi - v) / range * inner;
  const top = y(Math.max(0, pnl)),
    bot = y(Math.min(0, pnl));
  const doji = Math.abs(pnl) < range * 0.03;
  const col = elder ? 'var(--text-dim)' : doji ? 'var(--text)' : pnl >= 0 ? 'var(--green)' : 'var(--red)';
  const bw = W * 0.62,
    bx = (W - bw) / 2,
    cx = W / 2,
    sw = Math.max(1.5, W * 0.06);
  const bodyH = Math.max(doji ? 3 : 4, bot - top);
  const hollow = fill === 'hollow',
    dashed = fill === 'dashed';
  return /*#__PURE__*/React.createElement("svg", {
    width: W,
    height: H,
    viewBox: '0 0 ' + W + ' ' + H,
    role: "img",
    "aria-label": title || 'Maru ' + (pnl >= 0 ? '+' : '−') + '$' + Math.abs(pnl),
    style: {
      display: 'block',
      overflow: 'visible'
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: cx,
    x2: cx,
    y1: y(hi),
    y2: y(lo),
    stroke: col,
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeDasharray: dashed ? '3 3' : undefined,
    opacity: dashed ? .6 : 1
  }), /*#__PURE__*/React.createElement("rect", {
    x: bx + (hollow || dashed ? sw / 2 : 0),
    y: doji ? top - 1.5 : top,
    width: bw - (hollow || dashed ? sw : 0),
    height: bodyH,
    rx: Math.min(3, bw * 0.08),
    fill: hollow || dashed ? 'var(--surface)' : col,
    stroke: hollow || dashed ? col : 'none',
    strokeWidth: sw,
    strokeDasharray: dashed ? '4 3' : undefined,
    opacity: dashed ? .6 : 1
  }), eyes && !dashed && bodyH > 14 && /*#__PURE__*/React.createElement("g", {
    fill: hollow ? col : 'var(--surface)'
  }, /*#__PURE__*/React.createElement("circle", {
    cx: cx - bw * 0.18,
    cy: top + Math.min(10, bodyH * 0.28),
    r: Math.max(1.6, bw * 0.07)
  }), /*#__PURE__*/React.createElement("circle", {
    cx: cx + bw * 0.18,
    cy: top + Math.min(10, bodyH * 0.28),
    r: Math.max(1.6, bw * 0.07)
  })), live && /*#__PURE__*/React.createElement("line", {
    x1: 0,
    x2: W,
    y1: y(0),
    y2: y(0),
    stroke: "var(--border2)",
    strokeDasharray: "2 3"
  }));
}
function MaruMark({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size * 0.5,
    height: size,
    viewBox: "0 0 9 18",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "4.5",
    x2: "4.5",
    y1: "0.5",
    y2: "17.5",
    stroke: "var(--accent)",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "4",
    width: "7",
    height: "10",
    rx: "1",
    fill: "var(--accent)"
  }));
}
function FormTag({
  form
}) {
  if (!form) return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-dim)'
    }
  }, "\u2014");
  const c = form === 'marubozu' ? 'var(--accent)' : form === 'body' ? 'var(--green)' : 'var(--text-dim)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: c,
      border: '1px solid ' + c,
      borderRadius: 'var(--radius-chip)',
      padding: '1px 6px',
      whiteSpace: 'nowrap'
    }
  }, MARU_FORMS.find(f => f.id === form).name);
}
Object.assign(window, {
  Maru,
  MaruMark,
  maruForm,
  MARU_FORMS,
  FormTag
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/Maru.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/Shell.jsx
try { (() => {
const fmt = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
const fmtS = n => (n > 0 ? '+' : n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
const SKINS = [{
  value: 'original',
  label: 'Original'
}, {
  value: 'cream',
  label: 'PostHog'
}, {
  value: 'white',
  label: 'Coinbase'
}, {
  value: 'maru',
  label: 'Maru'
}, {
  value: 'cockpit',
  label: 'Cockpit'
}];
function H({
  children,
  size = 15,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: size,
      lineHeight: 1.15,
      color: 'var(--text)',
      ...style
    }
  }, children);
}
function Eyebrow({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      ...style
    }
  }, children);
}
function TitleBar({
  acct,
  stage,
  setStage,
  onAccount,
  skin,
  setSkin,
  mode,
  setMode
}) {
  const {
    Segmented,
    Button
  } = window.RuleframeDesignSystem_c98a07;
  const [wide, setWide] = React.useState(window.innerWidth > 1100);
  React.useEffect(() => {
    const f = () => setWide(window.innerWidth > 1100);
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 52,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 16px',
      minWidth: 0,
      overflow: 'hidden',
      background: 'var(--panel)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(MaruMark, {
    size: 20
  }), /*#__PURE__*/React.createElement(H, {
    size: 17
  }, "PayoutPartner")), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 22,
      background: 'var(--border)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-mid)',
      whiteSpace: 'nowrap',
      flexShrink: 1,
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, acct.name, " \xB7 ", acct.size), /*#__PURE__*/React.createElement(Segmented, {
    tone: "amber",
    size: "sm",
    options: ['EVAL', 'FUNDED'],
    value: stage,
    onChange: setStage
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), wide && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, "Skin"), /*#__PURE__*/React.createElement(Segmented, {
    size: "sm",
    options: SKINS,
    value: skin,
    onChange: setSkin,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: () => setMode(mode === 'dark' ? 'light' : 'dark'),
    "aria-label": "Toggle light/dark"
  }, wide ? mode === 'dark' ? '☾ Dark' : '☀ Light' : mode === 'dark' ? '☾' : '☀'), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "\u21C4",
    onClick: onAccount,
    style: {
      flexShrink: 0
    }
  }, wide ? 'Account' : ''), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "\u2699",
    style: {
      flexShrink: 0
    },
    "aria-label": "Settings"
  }, wide ? 'Settings' : ''));
}
function LeftPanel({
  acct,
  stage,
  state,
  today,
  onEndSession,
  onEndDay
}) {
  const {
    StatRow,
    ProgressBar,
    Pill
  } = window.RuleframeDesignSystem_c98a07;
  const terms = PP.terms[acct.size] || PP.terms['50K'];
  const breached = state === 'breached',
    empty = state === 'empty',
    loading = state === 'loading';
  const bal = empty ? terms.start : state === 'near' ? 48730 : breached ? 47960 : acct.balance;
  const floor = empty ? terms.start - 2000 : 48420;
  const cushion = bal - floor;
  const used = Math.max(0, Math.min(100, (1 - cushion / 2000) * 100));
  const tone = breached ? 'red' : cushion < 500 ? 'amber' : 'green';
  const sk = loading ? {
    color: 'transparent',
    background: 'var(--surface3)',
    borderRadius: 4
  } : {};
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 290,
      flex: 'none',
      background: 'var(--panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: 14,
      gap: 12,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid ' + (breached ? 'var(--red)' : cushion < 500 ? 'var(--amber)' : 'var(--border)'),
      borderRadius: 'var(--radius-card)',
      padding: '14px 16px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Account health"), breached ? /*#__PURE__*/React.createElement(Pill, {
    tone: "nogo"
  }, "BREACHED") : cushion < 500 ? /*#__PURE__*/React.createElement(Pill, {
    tone: "pending"
  }, "NEAR FLOOR") : empty ? /*#__PURE__*/React.createElement(Pill, null, "NEW") : /*#__PURE__*/React.createElement(Pill, {
    tone: "go"
  }, "OK")), /*#__PURE__*/React.createElement(StatRow, {
    label: "Balance",
    value: /*#__PURE__*/React.createElement("span", {
      style: sk
    }, fmt(bal))
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Floor",
    value: /*#__PURE__*/React.createElement("span", {
      style: sk
    }, fmt(floor))
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Target",
    value: /*#__PURE__*/React.createElement("span", {
      style: sk
    }, fmt(terms.target)),
    tone: "green"
  }), stage === 'FUNDED' && /*#__PURE__*/React.createElement(StatRow, {
    label: "Buffer",
    value: fmt(Math.max(0, bal - terms.start))
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Cushion",
    value: /*#__PURE__*/React.createElement("span", {
      style: sk
    }, fmt(cushion)),
    tone: tone,
    pill: true
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    value: used,
    tone: tone === 'green' ? 'green' : tone === 'amber' ? 'amber' : 'red',
    height: 6,
    style: {
      marginTop: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-dim)',
      marginTop: 4
    }
  }, Math.round(used), "% of $2,000 EOD drawdown used"), state === 'corrected' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 11.5,
      lineHeight: 1.45,
      padding: '7px 9px',
      borderRadius: 'var(--radius-tile)',
      background: 'var(--surface2)',
      border: '1px dashed var(--border2)',
      color: 'var(--text-mid)'
    }
  }, "\u270E Balance corrected from the ledger: $50,460 \u2192 $50,420. The ledger is the source of truth."), breached && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 11.5,
      color: 'var(--red)'
    }
  }, "Read-only. Retired 24/10/2026, logged to Cost.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      padding: '14px 16px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    style: {
      marginBottom: 6
    }
  }, "Today"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 22,
      fontWeight: 700,
      color: empty ? 'var(--text-dim)' : today.pnl >= 0 ? 'var(--green)' : 'var(--red)'
    }
  }, empty ? '$0' : fmtS(today.pnl)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)'
    }
  }, empty ? 'No trades yet' : today.n + ' trades · peak ' + fmtS(today.peak)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)',
      marginTop: 6
    }
  }, "Day cap ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--text)'
    }
  }, fmt(terms.dayCap)))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, empty ? /*#__PURE__*/React.createElement(Maru, {
    pnl: 0,
    peak: 0,
    trough: 0,
    height: 92,
    muted: true
  }) : /*#__PURE__*/React.createElement(Maru, {
    pnl: today.pnl,
    peak: today.peak,
    trough: today.trough,
    height: 92,
    live: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginTop: 4
    }
  }, "Maru \xB7 forming"))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    disabled: breached,
    onClick: onEndSession,
    style: {
      padding: '12px 14px',
      borderRadius: 'var(--radius-nav)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontFamily: 'inherit',
      fontWeight: 700,
      fontSize: 13,
      textAlign: 'left',
      cursor: breached ? 'not-allowed' : 'pointer',
      opacity: breached ? .5 : 1
    }
  }, "\u25A0 End Session", /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 400,
      fontSize: 11,
      opacity: .85
    }
  }, "Runs Jessi's coaching review")), /*#__PURE__*/React.createElement("button", {
    disabled: breached,
    onClick: onEndDay,
    style: {
      padding: '11px 14px',
      borderRadius: 'var(--radius-nav)',
      border: '1px dashed var(--border2)',
      background: 'transparent',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontWeight: 600,
      fontSize: 13,
      textAlign: 'left',
      cursor: breached ? 'not-allowed' : 'pointer',
      opacity: breached ? .5 : 1
    }
  }, "\uD83D\uDCC1 End Day & Save", /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 400,
      fontSize: 11,
      color: 'var(--text-dim)'
    }
  }, "Writes today's snapshot to disk")));
}
const MSG_T = {
  coach: {
    c: 'var(--accent)',
    l: 'Coaching'
  },
  warn: {
    c: 'var(--red)',
    l: 'Rule break'
  },
  fix: {
    c: 'var(--text-dim)',
    l: 'Data correction'
  }
};
function Jessi({
  msgs,
  onSend,
  open,
  setOpen
}) {
  const [v, setV] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = 1e6;
  }, [msgs, open]);
  const last = msgs[msgs.length - 1];
  const send = t => {
    const x = (t ?? v).trim();
    if (!x) return;
    onSend(x);
    setV('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      borderTop: '1px solid var(--border)',
      background: 'var(--surface)'
    }
  }, open && /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      maxHeight: 'min(220px, 26vh)',
      overflow: 'auto',
      padding: '12px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, msgs.map((m, i) => m.role === 'user' ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      alignSelf: 'flex-end',
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-bubble)',
      padding: '8px 12px',
      fontSize: 13,
      maxWidth: '70%'
    }
  }, m.text) : /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      alignSelf: 'flex-start',
      maxWidth: '78%',
      width: 'fit-content',
      borderLeft: '3px solid ' + MSG_T[m.type || 'coach'].c,
      background: m.type === 'warn' ? 'var(--red-dim)' : 'transparent',
      padding: '4px 0 4px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: MSG_T[m.type || 'coach'].c
    }
  }, MSG_T[m.type || 'coach'].l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.5,
      color: m.type === 'fix' ? 'var(--text-mid)' : 'var(--text)'
    }
  }, m.text), m.replies && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 6,
      flexWrap: 'wrap'
    }
  }, m.replies.map(r => /*#__PURE__*/React.createElement("button", {
    key: r,
    onClick: () => send(r),
    style: {
      fontFamily: 'inherit',
      fontSize: 11.5,
      whiteSpace: 'nowrap',
      padding: '4px 11px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid var(--border2)',
      background: 'var(--surface2)',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, r)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 16px',
      borderTop: open ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      fontSize: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, "Jessi ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      fontSize: 11,
      transform: open ? 'rotate(90deg)' : 'none',
      display: 'inline-block'
    }
  }, "\u25B8")), !open && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-mid)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      minWidth: 0,
      flex: '0 1 auto'
    }
  }, "\u201C", last.text, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-bubble)',
      padding: '4px 4px 4px 12px',
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: v,
    onChange: e => setV(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "type\u2026",
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => send(),
    "aria-label": "Send",
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontWeight: 800,
      cursor: 'pointer'
    }
  }, "\u2191"))));
}
Object.assign(window, {
  TitleBar,
  LeftPanel,
  Jessi,
  H,
  Eyebrow,
  fmt,
  fmtS,
  SKINS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/TabDaily.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PlanTab() {
  const {
    Card
  } = window.RuleframeDesignSystem_c98a07;
  const [chk, setChk] = React.useState({
    zones: true,
    max: false,
    review: false
  });
  const stages = [['Stage 1', 'Foundations', 'gate: process score ≥ 70 for 10 sessions', 'current'], ['Stage 2', 'Consistency', 'gate: 3 weeks with 0 size breaches', 'locked'], ['Stage 3', 'Payout', 'gate: Body or better 15 of 20 sessions', 'locked']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "90-day apprenticeship \xB7 stages unlock on process, not P&L"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      gap: 0
    }
  }, stages.map(([s, n, g, st], i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      border: '1px solid ' + (st === 'current' ? 'var(--accent)' : 'var(--border)'),
      borderRadius: 'var(--radius-tile)',
      padding: '10px 12px',
      background: st === 'current' ? 'var(--accent-dim)' : 'var(--surface2)',
      opacity: st === 'locked' ? .65 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: st === 'current' ? 'var(--accent)' : 'var(--text-dim)',
      fontWeight: 700
    }
  }, s, " ", st === 'locked' ? '· locked' : '· day 23 of 30'), /*#__PURE__*/React.createElement(H, {
    size: 15,
    style: {
      margin: '4px 0'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-mid)'
    }
  }, g)), i < 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'center',
      padding: '0 6px',
      color: 'var(--text-dim)'
    }
  }, "\u2500\u2500\u25BA"))))), /*#__PURE__*/React.createElement(Card, {
    title: "Today\u2019s checklist"
  }, [['zones', 'Pre-marked zones on 1H and 15M'], ['max', 'Max trades set: 3'], ['review', 'End-day review written']].map(([k, l]) => /*#__PURE__*/React.createElement("label", {
    key: k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 0',
      borderBottom: '1px solid var(--border)',
      fontSize: 13,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: chk[k],
    onChange: () => setChk({
      ...chk,
      [k]: !chk[k]
    }),
    style: {
      accentColor: 'var(--accent)',
      width: 16,
      height: 16
    }
  }), l))));
}
function WhatIfTab() {
  const {
    Card,
    Verdict
  } = window.RuleframeDesignSystem_c98a07;
  const c = v => ({
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
    color: v >= 0 ? 'var(--green)' : 'var(--red)'
  });
  const sum = k => PP.trades.reduce((a, t) => a + t[k], 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Today \xB7 if every exit had been held"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 8
    }
  }, [['Actual', 'pnl'], ['+5 min', 'h5'], ['+2 h', 'h2'], ['To EOD', 'eod']].map(([l, k]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: '8px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      ...c(sum(k)),
      fontSize: 17
    }
  }, fmtS(sum(k))))))), PP.trades.map((t, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    title: 'Trade ' + t.t + ' · ' + t.side + ' ' + t.qty + ' ' + t.sym
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      flexWrap: 'wrap',
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("span", null, "Actual ", /*#__PURE__*/React.createElement("b", {
    style: c(t.pnl)
  }, fmtS(t.pnl))), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "\u2502"), /*#__PURE__*/React.createElement("span", null, "If held +5 min ", /*#__PURE__*/React.createElement("b", {
    style: c(t.h5)
  }, fmtS(t.h5))), /*#__PURE__*/React.createElement("span", null, "+2 h ", /*#__PURE__*/React.createElement("b", {
    style: c(t.h2)
  }, fmtS(t.h2))), /*#__PURE__*/React.createElement("span", null, "to EOD ", /*#__PURE__*/React.createElement("b", {
    style: c(t.eod)
  }, fmtS(t.eod)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-mid)',
      marginTop: 6
    }
  }, "Verdict: ", t.h5 > t.pnl ? 'exits early on winners' : 'exit was right', t.h2 < 0 ? ' · trailing-drawdown risk if held 2 h' : ''))), /*#__PURE__*/React.createElement(Verdict, {
    tone: "focus"
  }, "Pattern across 18 days: winners cut inside 5 minutes gave back an average of $42 against holding to +5 min. Losers held past the plan cost more than that."));
}
function FormsCard() {
  const {
    Card
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement(Card, {
    title: "Maru is today \xB7 three forms, recalculated every session"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 10
    }
  }, MARU_FORMS.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: 12,
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, _extends({}, f.day, {
    height: 84
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(H, {
    size: 15
  }, f.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-mid)',
      lineHeight: 1.45,
      margin: '4px 0 6px'
    }
  }, f.meaning), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      lineHeight: 1.5,
      background: 'var(--surface2)',
      borderLeft: '2px solid var(--accent)',
      padding: '5px 7px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, f.rule, " "), f.gate))))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)',
      marginTop: 8
    }
  }, "The body is what you kept. The wick is what you reached for and gave back. Forms are never banked. Tomorrow starts from zero."));
}
function InsightsTab() {
  const {
    Card
  } = window.RuleframeDesignSystem_c98a07;
  const wk = PP.days.slice(-5);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(FormsCard, null), /*#__PURE__*/React.createElement(Card, {
    title: "This week \xB7 five Marus"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,1fr)',
      gap: 8
    }
  }, wk.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.d,
    style: {
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: 10,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--text-mid)'
    }
  }, d.dow, " ", d.d.slice(0, 5)), /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 90
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      color: d.pnl >= 0 ? 'var(--green)' : 'var(--red)'
    }
  }, fmtS(d.pnl)), /*#__PURE__*/React.createElement(FormTag, {
    form: maruForm(d)
  }))))), /*#__PURE__*/React.createElement(Card, {
    title: "Pattern memory"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55
    }
  }, "The Wick you keep returning to: ", /*#__PURE__*/React.createElement("b", null, "3 Wick days in 18"), ", all after a second loss. Body days follow a 2-trade max.")));
}
function TradesTab() {
  const {
    Card
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement(Card, {
    title: "Trade log \xB7 today"
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12.5,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Time IST', 'Side', 'Qty', 'Symbol', 'P&L'].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      textAlign: 'left',
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      padding: '6px',
      borderBottom: '1px solid var(--border)'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, PP.trades.map((t, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      fontFamily: 'var(--font-mono)'
    }
  }, t.t), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, t.side), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, t.qty), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, t.sym), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      color: t.pnl >= 0 ? 'var(--green)' : 'var(--red)'
    }
  }, fmtS(t.pnl)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 11.5,
      color: 'var(--text-dim)'
    }
  }, "\uFF0B Import broker CSV"));
}
function AnalysisTab() {
  const {
    Card,
    StatRow
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Session"
  }, /*#__PURE__*/React.createElement(StatRow, {
    label: "Window",
    value: "NY 19:00\u201321:00 IST"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Status",
    value: "OPEN",
    tone: "green"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "Daily bias",
    value: "Conflicted \u2014 wait",
    mono: false
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Levels"
  }, /*#__PURE__*/React.createElement(StatRow, {
    label: "PDH",
    value: "21,450.00"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "PDL",
    value: "21,210.00"
  }), /*#__PURE__*/React.createElement(StatRow, {
    label: "POI",
    value: "21,340.00"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1',
      fontSize: 11.5,
      color: 'var(--text-dim)'
    }
  }, "Market-data source for the beta not chosen yet; no chart drawn (brief constraint)."));
}
Object.assign(window, {
  PlanTab,
  WhatIfTab,
  InsightsTab,
  TradesTab,
  AnalysisTab,
  FormsCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/TabDaily.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/TabJournal.jsx
try { (() => {
function Radar({
  vals
}) {
  const keys = Object.keys(vals),
    n = keys.length,
    R = 70,
    c = 90;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r];
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: "180",
    height: "180",
    viewBox: "0 0 180 180"
  }, [.33, .66, 1].map(k => /*#__PURE__*/React.createElement("polygon", {
    key: k,
    points: keys.map((_, i) => pt(i, R * k).join(',')).join(' '),
    fill: "none",
    stroke: "var(--border)"
  })), /*#__PURE__*/React.createElement("polygon", {
    points: keys.map((k, i) => pt(i, R * vals[k] / 100).join(',')).join(' '),
    fill: "color-mix(in srgb,var(--accent) 22%,transparent)",
    stroke: "var(--accent)",
    strokeWidth: "1.5"
  }), keys.map((k, i) => {
    const [x, y] = pt(i, R + 12);
    return /*#__PURE__*/React.createElement("text", {
      key: k,
      x: x,
      y: y,
      fontSize: "10",
      textAnchor: "middle",
      dominantBaseline: "middle",
      fill: "var(--text-mid)",
      fontFamily: "var(--font-ui)"
    }, k);
  }));
}
function Equity({
  days
}) {
  let s = 0;
  const pts = days.map(d => s += d.pnl);
  const mx = Math.max(...pts, 0),
    mn = Math.min(...pts, 0),
    W = 560,
    Hh = 110;
  const xy = pts.map((v, i) => [i / (pts.length - 1) * W, 6 + (mx - v) / (mx - mn || 1) * (Hh - 12)]);
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: '0 0 ' + W + ' ' + Hh,
    style: {
      width: '100%',
      height: Hh,
      display: 'block'
    },
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    x2: W,
    y1: 6 + mx / (mx - mn) * (Hh - 12),
    y2: 6 + mx / (mx - mn) * (Hh - 12),
    stroke: "var(--border2)",
    strokeDasharray: "3 4"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: xy.map(p => p.join(',')).join(' '),
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "2",
    vectorEffect: "non-scaling-stroke"
  }));
}
function Calendar({
  days
}) {
  const map = {};
  days.forEach(d => {
    map[+d.d.split('/')[0]] = d;
  });
  const cells = [];
  for (let i = 0; i < 3; i++) cells.push(null);
  for (let i = 1; i <= 31; i++) cells.push(i);
  while (cells.length % 7) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr) 64px',
      gap: 4
    }
  }, ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su', 'Week'].map(h => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      padding: '0 2px'
    }
  }, h)), weeks.map((w, wi) => [...w.map((c, ci) => {
    const d = c && map[c];
    return /*#__PURE__*/React.createElement("div", {
      key: wi + '-' + ci,
      style: {
        minHeight: 50,
        borderRadius: 'var(--radius-tile)',
        padding: '4px 5px',
        border: '1px solid ' + (d ? d.pnl >= 0 ? 'color-mix(in srgb,var(--green) 40%,transparent)' : 'color-mix(in srgb,var(--red) 40%,transparent)' : 'var(--border)'),
        background: d ? d.pnl >= 0 ? 'var(--green-tint)' : 'var(--red-tint)' : 'transparent',
        opacity: c ? 1 : .3
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: 'var(--text-dim)'
      }
    }, c || ''), d && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11.5,
        fontWeight: 700,
        color: d.pnl >= 0 ? 'var(--green)' : 'var(--red)'
      }
    }, fmtS(d.pnl)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: 'var(--text-dim)'
      }
    }, d.n, "t")));
  }), /*#__PURE__*/React.createElement("div", {
    key: wi + 'w',
    style: {
      alignSelf: 'center',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 700,
      textAlign: 'right',
      color: 'var(--text-mid)'
    }
  }, (() => {
    const t = w.reduce((a, c) => a + (c && map[c] ? map[c].pnl : 0), 0);
    return t ? fmtS(t) : '·';
  })())]));
}
function JournalEntry({
  d,
  open,
  onToggle
}) {
  const sel = {
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-tile)',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 12,
    padding: '5px 7px',
    width: '100%'
  };
  const lbl = {
    fontSize: 9.5,
    fontWeight: 700,
    letterSpacing: '.06em',
    textTransform: 'uppercase',
    color: 'var(--text-dim)',
    marginBottom: 3
  };
  const f = maruForm(d);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      padding: '10px 4px',
      background: 'none',
      border: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      width: 10
    }
  }, open ? '▾' : '▸'), /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 26,
    eyes: false
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      width: 120
    }
  }, d.dow, " ", d.d), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      color: d.pnl >= 0 ? 'var(--green)' : 'var(--red)',
      width: 70
    }
  }, fmtS(d.pnl)), /*#__PURE__*/React.createElement(FormTag, {
    form: f
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)'
    }
  }, "note \xB7 2 \uD83D\uDCF7")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 4px 16px 24px',
      display: 'grid',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      flexWrap: 'wrap',
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, [['Trades', d.n], ['Winners', Math.ceil(d.n / 2)], ['Losers', Math.floor(d.n / 2)], ['Gross', fmtS(d.pnl + 8 * d.n)], ['Comm.', '−$' + 8 * d.n], ['Win%', Math.round(Math.ceil(d.n / 2) / d.n * 100) + '%'], ['Giveback', fmt(d.giveback)], ['Max size', d.maxSize]].map(([k, v]) => /*#__PURE__*/React.createElement("span", {
    key: k
  }, k, " ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--text)'
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "State of mind"), /*#__PURE__*/React.createElement("select", {
    style: sel,
    defaultValue: d.disc > 80 ? 'focused' : 'rushed'
  }, ['calm', 'focused', 'rushed', 'frustrated', 'revenge', 'fearful', 'overconfident'].map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Followed plan"), /*#__PURE__*/React.createElement("select", {
    style: sel,
    defaultValue: d.disc > 80 ? 'yes' : 'partly'
  }, ['yes', 'partly', 'no'].map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Main mistake"), /*#__PURE__*/React.createElement("select", {
    style: sel,
    defaultValue: d.over ? 'oversized' : d.revenge ? 'revenge re-entry' : 'cut winner early'
  }, ['overtraded', 'revenge re-entry', 'oversized', 'moved stop', 'cut winner early', 'held loser', 'traded both sides', 'no pre-marked zone', 'traded outside session', 'chased entry'].map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o))))), /*#__PURE__*/React.createElement("textarea", {
    placeholder: "free notes \u2026",
    rows: "2",
    style: {
      ...sel,
      resize: 'vertical'
    }
  }), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Lesson"), /*#__PURE__*/React.createElement("input", {
    placeholder: "one line",
    style: sel
  }))));
}
function JournalTab({
  state
}) {
  const {
    KpiTile,
    Card
  } = window.RuleframeDesignSystem_c98a07;
  const [open, setOpen] = React.useState(0);
  if (state === 'empty') return /*#__PURE__*/React.createElement(EmptyState, {
    title: "No trades yet",
    body: "Your calendar, stats and Marus start with the first logged session. Jessi will run your pre-session check when you\u2019re ready."
  });
  const days = PP.days;
  const wins = days.filter(d => d.pnl > 0),
    loss = days.filter(d => d.pnl < 0);
  const net = days.reduce((a, d) => a + d.pnl, 0),
    gw = wins.reduce((a, d) => a + d.pnl, 0),
    gl = -loss.reduce((a, d) => a + d.pnl, 0);
  const rev = [...days].reverse();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6,1fr)',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(KpiTile, {
    label: "Net P&L",
    value: fmtS(net),
    tone: net >= 0 ? 'green' : 'red'
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Win rate",
    value: Math.round(wins.length / days.length * 100) + '%'
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Profit factor",
    value: (gw / gl).toFixed(2)
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Avg W / L",
    value: '$' + Math.round(gw / wins.length) + ' / $' + Math.round(gl / loss.length)
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Expectancy",
    value: fmtS(Math.round(net / days.length))
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Green days",
    value: wins.length + '/' + days.length
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) 220px',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "P&L calendar ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text)',
        letterSpacing: 0,
        textTransform: 'none',
        fontWeight: 600
      }
    }, "\u2039 Oct 2026 \u203A"))
  }, /*#__PURE__*/React.createElement(Calendar, {
    days: days
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Discipline radar"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Radar, {
    vals: {
      Rules: 82,
      Risk: 74,
      Edge: 58,
      Process: 79,
      Consistency: 66
    }
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Equity curve"
  }, /*#__PURE__*/React.createElement(Equity, {
    days: days
  })), /*#__PURE__*/React.createElement(Card, {
    title: "This month as Marus"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 6,
      overflowX: 'auto',
      paddingBottom: 4
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    title: d.d + ' ' + fmtS(d.pnl),
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 70,
    eyes: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 8.5,
      color: 'var(--text-dim)',
      marginTop: 2
    }
  }, d.d.split('/')[0]))))), /*#__PURE__*/React.createElement(Card, {
    title: "Daily journal"
  }, rev.slice(0, 6).map((d, i) => /*#__PURE__*/React.createElement(JournalEntry, {
    key: d.d,
    d: d,
    open: open === i,
    onToggle: () => setOpen(open === i ? -1 : i)
  }))));
}
function EmptyState({
  title,
  body
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      placeItems: 'center',
      padding: '60px 20px',
      textAlign: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: 0,
    peak: 0,
    trough: 0,
    height: 80,
    elder: true
  }), /*#__PURE__*/React.createElement(H, {
    size: 18
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)',
      maxWidth: '44ch',
      lineHeight: 1.55
    }
  }, body));
}
function Loading() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, [60, 180, 110, 220].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: h,
      borderRadius: 'var(--radius-card)',
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      animation: 'rf-pulse 1.4s ease-in-out infinite'
    }
  })));
}
Object.assign(window, {
  JournalTab,
  EmptyState,
  Loading,
  Calendar,
  Equity,
  Radar,
  JournalEntry
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/TabJournal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/TabMoney.jsx
try { (() => {
function recovery() {
  const fees = PP.cost.reduce((a, c) => a + c.fee, 0),
    pay = PP.payouts.reduce((a, p) => a + p.amount, 0);
  return {
    fees,
    pay,
    pct: Math.round(pay / fees * 100)
  };
}
function repaidIds() {
  let left = PP.payouts.reduce((a, p) => a + p.amount, 0);
  const s = new Set();
  for (const c of PP.cost) {
    if (c.id === 'resets') continue;
    if (left >= c.fee) {
      s.add(c.id);
      left -= c.fee;
    } else break;
  }
  return s;
}
function RecoveryBar({
  big
}) {
  const r = recovery();
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: big ? 44 : 28,
      lineHeight: 1
    }
  }, r.pct, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "Recovery \xB7 ", fmt(r.pay), " payouts \xF7 ", fmt(r.fees), " fees spent")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 10,
      background: 'var(--surface3)',
      borderRadius: 'var(--radius-chip)',
      overflow: 'hidden',
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: Math.min(100, r.pct) + '%',
      height: '100%',
      background: 'var(--accent)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 10,
      color: 'var(--text-dim)',
      marginTop: 4,
      fontFamily: 'var(--font-mono)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "0%"), /*#__PURE__*/React.createElement("span", null, "50%"), /*#__PURE__*/React.createElement("span", null, "100% \xB7 next account is free")));
}
function PartnersShelf() {
  const g = PP.gate;
  const open = recovery().pct >= 100 || g.bodyStreak >= g.need;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      background: 'var(--surface)',
      padding: '12px 14px',
      opacity: open ? 1 : .5,
      filter: open ? 'none' : 'grayscale(1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    style: {
      margin: 0
    }
  }, "Partner deals"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-chip)',
      padding: '1px 6px',
      color: 'var(--text-mid)'
    }
  }, "Affiliate"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)'
    }
  }, "we may earn a commission"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), !open && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-mid)'
    }
  }, "Deals open when your next account is earned.")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      width: 'max-content',
      animation: open ? 'pp-scroll 30s linear infinite' : 'none'
    }
  }, [...PP.partners, ...PP.partners].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 170,
      flex: 'none',
      border: '1px dashed var(--border2)',
      borderRadius: 'var(--radius-tile)',
      padding: 10,
      background: 'var(--surface2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      display: 'grid',
      placeItems: 'center',
      fontSize: 9,
      letterSpacing: '.1em',
      color: 'var(--text-dim)',
      fontFamily: 'var(--font-mono)'
    }
  }, "PARTNER BANNER"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, p), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-dim)'
    }
  }, "Code shown on click"))))));
}
function CostTab({
  state
}) {
  const {
    KpiTile,
    Card,
    Pill
  } = window.RuleframeDesignSystem_c98a07;
  const r = recovery();
  const rep = repaidIds();
  if (state === 'loading') return /*#__PURE__*/React.createElement(Loading, null);
  const st = {
    blown: 'nogo',
    funded: 'go',
    active: 'pending',
    passed: 'go'
  };
  const sp = PP.split;
  const pay = r.pay;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(KpiTile, {
    label: "Spent on evals",
    value: fmt(r.fees)
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Payouts",
    value: fmt(r.pay),
    tone: "green"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Net recovery",
    value: fmtS(r.pay - r.fees),
    tone: "red"
  }), /*#__PURE__*/React.createElement(KpiTile, {
    label: "Accounts bought",
    value: PP.cost.length - 1 + 3
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(RecoveryBar, null)), /*#__PURE__*/React.createElement(Card, {
    title: "Payout split \xB7 set once"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: 30,
      borderRadius: 'var(--radius-tile)',
      overflow: 'hidden',
      border: '1px solid var(--border)'
    }
  }, [['Recover', sp.recover, 'var(--accent)', 'repays Elders'], ['Next', sp.next, 'var(--green)', 'next account'], ['You', sp.you, 'var(--text-dim)', 'yours to keep']].map(([k, v, c, s]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      width: v + '%',
      background: 'color-mix(in srgb,' + c + ' 22%,transparent)',
      borderRight: '1px solid var(--border)',
      padding: '0 8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: 11.5
    }
  }, /*#__PURE__*/React.createElement("b", null, k, " ", v, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, fmt(pay * v / 100))))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      marginTop: 6
    }
  }, "Payout #1 \xB7 30/9/2026 \xB7 ", fmt(pay), " from Lucid B. A Child can only be born from the Next pot.")), /*#__PURE__*/React.createElement(Card, {
    title: "Ledger \xB7 all accounts"
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12.5,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Date', 'Firm', 'Account', 'Size', 'Fee', 'Funded by', 'Status', 'Repaid'].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      textAlign: 'left',
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      padding: '6px 6px',
      borderBottom: '1px solid var(--border)'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, PP.cost.map((c, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      color: 'var(--text-mid)'
    }
  }, c.d), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, c.firm), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, c.acct), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, c.size), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      fontFamily: 'var(--font-mono)'
    }
  }, fmt(c.fee)), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      fontSize: 11.5,
      color: 'var(--text-mid)'
    }
  }, c.funded_by === 'own' ? 'own cash' : 'payout · Lucid B'), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px'
    }
  }, st[c.status] ? /*#__PURE__*/React.createElement(Pill, {
    tone: c.status === 'blown' ? 'neutral' : st[c.status]
  }, c.status.toUpperCase()) : '—'), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '7px 6px',
      fontSize: 11.5,
      color: rep.has(c.id) ? 'var(--green)' : 'var(--text-dim)'
    }
  }, c.id === 'resets' ? '—' : rep.has(c.id) ? '● repaid' : '○ open')))))), state !== 'breached' && /*#__PURE__*/React.createElement(PartnersShelf, null));
}
function FamilyTab({
  state
}) {
  const {
    Card
  } = window.RuleframeDesignSystem_c98a07;
  const f = PP.family;
  const rep = repaidIds();
  const r = recovery();
  const g = PP.gate;
  const [sel, setSel] = React.useState(f.maru.id);
  const all = [...f.elders.map(e => ({
    ...e,
    role: 'Elder'
  })), {
    ...f.maru,
    role: 'Maru'
  }, ...f.children.map(c => ({
    ...c,
    role: 'Child'
  }))];
  const cur = all.find(a => a.id === sel);
  const node = (a, h) => /*#__PURE__*/React.createElement("button", {
    key: a.id,
    onClick: () => setSel(a.id),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
      background: sel === a.id ? 'var(--surface2)' : 'transparent',
      border: '1px solid ' + (sel === a.id ? 'var(--border2)' : 'transparent'),
      borderRadius: 'var(--radius-tile)',
      padding: '8px 10px',
      cursor: 'pointer',
      color: 'var(--text)',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: a.best.pnl,
    peak: a.best.peak,
    trough: a.best.trough,
    height: h,
    elder: a.role === 'Elder',
    fill: rep.has(a.id) ? 'solid' : 'hollow'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: a.role === 'Elder' ? 'var(--text-dim)' : 'var(--text)'
    }
  }, a.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: a.role === 'Maru' ? 'var(--accent)' : 'var(--text-dim)'
    }
  }, a.role === 'Elder' ? 'Elder · ' + a.breached : a.role === 'Maru' ? 'Maru · live' : 'Child · ' + a.stage));
  const line = {
    width: 1,
    background: 'var(--border2)',
    alignSelf: 'stretch',
    margin: '0 auto'
  };
  const gateOpen = r.pct >= 100 || g.bodyStreak >= g.need;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(RecoveryBar, {
    big: true
  })), /*#__PURE__*/React.createElement(Card, {
    title: "The family tree"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-chip)',
      padding: '3px 10px'
    }
  }, "Root \xB7 You \xB7 own cash"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...line,
      height: 14
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      justifyContent: 'center',
      borderTop: '1px solid var(--border2)',
      paddingTop: 6
    }
  }, f.elders.map(e => node({
    ...e,
    role: 'Elder'
  }, 70)), node({
    ...f.maru,
    role: 'Maru'
  }, 104)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'flex-start',
      marginLeft: 'auto',
      marginRight: '8%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...line,
      height: 16
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      color: 'var(--text-dim)',
      marginBottom: 2
    }
  }, "paid by payout"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, f.children.map(c => node({
    ...c,
    role: 'Child'
  }, 76)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
      padding: '8px 10px',
      opacity: .9
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: 120,
    peak: 140,
    trough: -10,
    height: 76,
    fill: "dashed"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-dim)'
    }
  }, "Next child"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, "not born yet")))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      fontSize: 10.5,
      color: 'var(--text-dim)',
      marginTop: 10,
      borderTop: '1px solid var(--border)',
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", null, "Portrait = cleanest day"), /*#__PURE__*/React.createElement("span", null, "\u25CF solid = repaid by payouts"), /*#__PURE__*/React.createElement("span", null, "\u25CB hollow = fee not yet repaid"), /*#__PURE__*/React.createElement("span", null, "\u2504 dashed = not born yet"), /*#__PURE__*/React.createElement("span", null, "Elders are grey, never red"))), cur && /*#__PURE__*/React.createElement(Card, {
    title: cur.role + ' · ' + cur.name,
    edge: cur.role === 'Maru' ? 'focus' : undefined
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: cur.best.pnl,
    peak: cur.best.peak,
    trough: cur.best.trough,
    height: 84,
    elder: cur.role === 'Elder',
    fill: rep.has(cur.id) ? 'solid' : 'hollow'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55
    }
  }, /*#__PURE__*/React.createElement("div", null, "Best day ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, fmtS(cur.best.pnl)), " \xB7 ", cur.size, " \xB7 ", rep.has(cur.id) ? 'fee repaid' : 'fee not yet repaid'), cur.lesson && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      color: 'var(--text-mid)'
    }
  }, "Lesson it paid for: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)',
      fontWeight: 600
    }
  }, cur.lesson)), cur.role === 'Child' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      color: 'var(--text-mid)'
    }
  }, "Born from ", cur.paidBy, ". Starts with all ", f.elders.length, " Elder lessons; Jessi checks the first five sessions against them."), cur.role === 'Maru' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      color: 'var(--text-mid)'
    }
  }, "Funded since ", cur.since, " \xB7 ", cur.payouts, " payout. In the cockpit he is today\u2019s candle.")))), /*#__PURE__*/React.createElement(Card, {
    title: "Next account",
    edge: gateOpen ? 'go' : undefined
  }, gateOpen ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13
    }
  }, "Earned. Recovery covers it. Suggested size: 50K (same or smaller than the last breach).") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mid)'
    }
  }, "Not earned yet. Either gate opens it:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, "Recovery \u2265 100%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 16
    }
  }, r.pct, "% ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      fontWeight: 400
    }
  }, "\xB7 ", fmt(r.fees - r.pay), " to go"))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-tile)',
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, "10 sessions at Body or better"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 4
    }
  }, Array.from({
    length: g.need
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 14,
      height: 14,
      borderRadius: 2,
      background: i < g.bodyStreak ? 'var(--green)' : 'var(--surface3)'
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)'
    }
  }, "No buy button until a gate opens. Fees to date ", fmt(r.fees), " \xB7 pass record 1 of 6."))), state !== 'breached' && /*#__PURE__*/React.createElement(PartnersShelf, null));
}
Object.assign(window, {
  CostTab,
  FamilyTab,
  RecoveryBar,
  PartnersShelf,
  recovery,
  repaidIds
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/TabMoney.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/data.js
try { (() => {
// Sample numbers only (brief: never real IDs or balances). Dates D/M/YYYY, times IST.
window.PP = {
  accounts: [{
    slot: 1,
    name: 'Lucid A',
    size: '50K',
    stage: 'EVAL',
    balance: 50420,
    last: '24/10/2026',
    cta: 'Trade this'
  }, {
    slot: 2,
    name: 'Lucid B',
    size: '100K',
    stage: 'FUNDED',
    balance: 101180,
    last: '23/10/2026',
    cta: 'Continue'
  }, {
    slot: 3,
    name: null,
    size: '50K',
    stage: 'EVAL',
    balance: null,
    last: null,
    cta: 'Trade this'
  }, {
    slot: 4,
    name: 'Apex C',
    size: '50K',
    stage: 'BREACHED',
    balance: 47960,
    last: '14/10/2026',
    idle: '12 days',
    cta: 'Start fresh'
  }, {
    slot: 5,
    name: null,
    size: '50K',
    stage: 'EVAL',
    balance: null,
    last: null,
    cta: 'Trade this'
  }],
  terms: {
    '50K': {
      target: 53000,
      dayCap: 1111,
      start: 50000
    },
    '100K': {
      target: 106000,
      dayCap: 2200,
      start: 100000
    }
  },
  // one row per trading day — fields mirror gr_history.json (pnl, peak, giveback, maxSize, over, disc, revenge, n)
  days: [{
    d: '1/10/2026',
    dow: 'Th',
    pnl: 120,
    peak: 150,
    trough: -40,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 88,
    revenge: 0,
    n: 2
  }, {
    d: '2/10/2026',
    dow: 'Fr',
    pnl: -80,
    peak: 60,
    trough: -120,
    giveback: 140,
    maxSize: 4,
    over: 0,
    disc: 72,
    revenge: 1,
    n: 3
  }, {
    d: '5/10/2026',
    dow: 'Mo',
    pnl: 240,
    peak: 240,
    trough: -10,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 92,
    revenge: 0,
    n: 2
  }, {
    d: '6/10/2026',
    dow: 'Tu',
    pnl: -310,
    peak: 420,
    trough: -330,
    giveback: 730,
    maxSize: 8,
    over: 2,
    disc: 31,
    revenge: 4,
    n: 11
  }, {
    d: '7/10/2026',
    dow: 'We',
    pnl: 60,
    peak: 90,
    trough: -30,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 81,
    revenge: 0,
    n: 2
  }, {
    d: '8/10/2026',
    dow: 'Th',
    pnl: 0,
    peak: 40,
    trough: -40,
    giveback: 40,
    maxSize: 2,
    over: 0,
    disc: 70,
    revenge: 0,
    n: 2
  }, {
    d: '9/10/2026',
    dow: 'Fr',
    pnl: 180,
    peak: 200,
    trough: -20,
    giveback: 20,
    maxSize: 4,
    over: 0,
    disc: 86,
    revenge: 0,
    n: 3
  }, {
    d: '12/10/2026',
    dow: 'Mo',
    pnl: -120,
    peak: 30,
    trough: -140,
    giveback: 150,
    maxSize: 2,
    over: 0,
    disc: 64,
    revenge: 1,
    n: 4
  }, {
    d: '13/10/2026',
    dow: 'Tu',
    pnl: 210,
    peak: 260,
    trough: -15,
    giveback: 50,
    maxSize: 4,
    over: 0,
    disc: 84,
    revenge: 0,
    n: 2
  }, {
    d: '14/10/2026',
    dow: 'We',
    pnl: 95,
    peak: 95,
    trough: 0,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 90,
    revenge: 0,
    n: 1
  }, {
    d: '15/10/2026',
    dow: 'Th',
    pnl: -60,
    peak: 110,
    trough: -90,
    giveback: 170,
    maxSize: 4,
    over: 0,
    disc: 66,
    revenge: 1,
    n: 4
  }, {
    d: '16/10/2026',
    dow: 'Fr',
    pnl: 140,
    peak: 180,
    trough: -25,
    giveback: 40,
    maxSize: 2,
    over: 0,
    disc: 82,
    revenge: 0,
    n: 2
  }, {
    d: '19/10/2026',
    dow: 'Mo',
    pnl: -80,
    peak: 20,
    trough: -110,
    giveback: 100,
    maxSize: 2,
    over: 0,
    disc: 70,
    revenge: 0,
    n: 3
  }, {
    d: '20/10/2026',
    dow: 'Tu',
    pnl: 150,
    peak: 170,
    trough: -30,
    giveback: 20,
    maxSize: 2,
    over: 0,
    disc: 87,
    revenge: 0,
    n: 2
  }, {
    d: '21/10/2026',
    dow: 'We',
    pnl: 240,
    peak: 240,
    trough: -20,
    giveback: 0,
    maxSize: 2,
    over: 0,
    disc: 91,
    revenge: 0,
    n: 2
  }, {
    d: '22/10/2026',
    dow: 'Th',
    pnl: -40,
    peak: 80,
    trough: -60,
    giveback: 120,
    maxSize: 4,
    over: 0,
    disc: 74,
    revenge: 0,
    n: 3
  }, {
    d: '23/10/2026',
    dow: 'Fr',
    pnl: -80,
    peak: 40,
    trough: -100,
    giveback: 120,
    maxSize: 2,
    over: 0,
    disc: 71,
    revenge: 1,
    n: 3
  }, {
    d: '24/10/2026',
    dow: 'Sa',
    pnl: 180,
    peak: 210,
    trough: -20,
    giveback: 30,
    maxSize: 2,
    over: 0,
    disc: 89,
    revenge: 0,
    n: 2
  }],
  trades: [{
    t: '10:42',
    side: 'Long',
    qty: 2,
    sym: 'MNQ',
    pnl: 60,
    h5: 110,
    h2: -40,
    eod: 210
  }, {
    t: '11:15',
    side: 'Long',
    qty: 2,
    sym: 'MNQ',
    pnl: 120,
    h5: 95,
    h2: 180,
    eod: 150
  }, {
    t: '19:08',
    side: 'Short',
    qty: 2,
    sym: 'MNQ',
    pnl: -40,
    h5: -70,
    h2: 30,
    eod: -120
  }, {
    t: '19:31',
    side: 'Long',
    qty: 1,
    sym: 'MGC',
    pnl: 40,
    h5: 65,
    h2: 140,
    eod: 90
  }],
  // funded_by: 'own' (hangs from root = you) or account id that paid out
  cost: [{
    d: '2/7/2026',
    firm: 'Apex',
    acct: 'Apex 1',
    id: 'apex1',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '11/7/2026',
    firm: 'Apex',
    acct: 'Apex 2',
    id: 'apex2',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '3/8/2026',
    firm: 'Topstep',
    acct: 'TS 1',
    id: 'ts1',
    size: '50K',
    fee: 165,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '20/8/2026',
    firm: 'Lucid',
    acct: 'Lucid B',
    id: 'lucidb',
    size: '100K',
    fee: 240,
    status: 'funded',
    funded_by: 'own'
  }, {
    d: '14/9/2026',
    firm: 'Apex',
    acct: 'Apex C',
    id: 'apexc',
    size: '50K',
    fee: 167,
    status: 'blown',
    funded_by: 'own'
  }, {
    d: '2/10/2026',
    firm: 'Lucid',
    acct: 'Lucid A',
    id: 'lucida',
    size: '50K',
    fee: 150,
    status: 'active',
    funded_by: 'lucidb'
  }, {
    d: '—',
    firm: 'Resets ×3',
    acct: '—',
    id: 'resets',
    size: '—',
    fee: 184,
    status: '—',
    funded_by: 'own'
  }],
  payouts: [{
    d: '30/9/2026',
    from: 'Lucid B',
    amount: 900
  }],
  split: {
    recover: 50,
    next: 30,
    you: 20
  },
  gate: {
    bodyStreak: 4,
    need: 10,
    cooldown: 0
  },
  family: {
    elders: [{
      id: 'apex1',
      name: 'Apex 1',
      size: '50K',
      breached: '9/7/2026',
      best: {
        pnl: 735,
        peak: 760,
        trough: -20
      },
      lesson: 'Sized to 18 against a cap of 4 after being +$735.'
    }, {
      id: 'apex2',
      name: 'Apex 2',
      size: '50K',
      breached: '1/8/2026',
      best: {
        pnl: 310,
        peak: 340,
        trough: -30
      },
      lesson: 'Moved the stop twice on one trade.'
    }, {
      id: 'ts1',
      name: 'TS 1',
      size: '50K',
      breached: '28/8/2026',
      best: {
        pnl: 280,
        peak: 280,
        trough: -10
      },
      lesson: 'Traded both sides of a news candle.'
    }, {
      id: 'apexc',
      name: 'Apex C',
      size: '50K',
      breached: '14/10/2026',
      best: {
        pnl: 260,
        peak: 290,
        trough: -20
      },
      lesson: 'Four revenge re-entries after the first stop.'
    }],
    maru: {
      id: 'lucidb',
      name: 'Lucid B',
      size: '100K',
      stage: 'FUNDED',
      since: '20/8/2026',
      best: {
        pnl: 240,
        peak: 240,
        trough: 0
      },
      payouts: 1
    },
    children: [{
      id: 'lucida',
      name: 'Lucid A',
      size: '50K',
      stage: 'EVAL',
      paidBy: 'Payout #1 · Next pot',
      best: {
        pnl: 240,
        peak: 240,
        trough: -10
      }
    }]
  },
  partners: ['Firm A · 50K eval', 'Firm B · 50K eval', 'Firm C · reset deal', 'Data / platform', 'Firm D · 25K eval']
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/data.js", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  // data-om-starter: inert presence marker — Claude Design's starter-usage
  // probe reads it. The closed panel renders nothing, so the marker rides
  // the <html> element as an attribute instead of a rendered node — zero
  // elements added, so page CSS (even structural selectors like
  // :nth-child) can never observe it. It records that the page WIRES a
  // tweaks panel, whether or not the panel is open. Keep this effect.
  React.useEffect(() => {
    document.documentElement.setAttribute('data-om-starter', 'tweaks-panel');
    return () => document.documentElement.removeAttribute('data-om-starter');
  }, []);
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-data.js
try { (() => {
// Extra sample data for v2 — mirrors sections of the original app (app/renderer/index.html).
Object.assign(window.PP, {
  instrument: {
    sym: 'MNQ',
    price: 20423.5,
    tf: '15M'
  },
  guards: [{
    id: 'size',
    name: 'Size guard',
    state: 'armed',
    detail: 'ARMED · cap 4 · flat'
  }, {
    id: 'stop',
    name: 'Per-trade stop',
    state: 'armed',
    detail: 'ARMED · $300'
  }, {
    id: 'prot',
    name: 'Protection',
    state: 'armed',
    detail: 'ARMED · G32'
  }],
  feedChecks: [['Chart bridge', 'ok', 'CDP 9222 attached'], ['Broker panel', 'ok', 'positions table read 3s ago'], ['Bar archive', 'ok', '15M bars current']],
  lastExit: {
    verdict: 'HIGHER than your last exit (20419.00)',
    score: '7/10 Strong · 5m',
    detail: 'Now 20423.00 vs exit 20419.00 = +4.00 pts',
    money: '2c +$16 · 4c +$32 (MNQ $2/pt)',
    bias: 'Matches your declared bias (long).'
  },
  dayPlan: {
    doneAt: 300,
    satisfaction: '$180 of $300',
    evalChunk: '$368 / day · 7 days',
    stopsLeft: 2,
    streakGate: 2,
    payoutWatch: '—',
    size: 2,
    brk: '—',
    sizeCap: 4,
    trades: 2,
    maxTrades: 3
  },
  news: [{
    day: 'Mon 26/10',
    items: [],
    past: true
  }, {
    day: 'Tue 27/10',
    items: [['CB Consumer Confidence', '19:30', 'high']],
    today: true
  }, {
    day: 'Wed 28/10',
    items: [['ADP Employment', '17:45', 'high'], ['FOMC Statement', '23:30', 'high']]
  }, {
    day: 'Thu 29/10',
    items: [['Advance GDP q/q', '18:00', 'high'], ['Unemployment Claims', '18:00', 'high']]
  }, {
    day: 'Fri 30/10',
    items: [['Core PCE m/m', '18:00', 'high']]
  }],
  ticket: {
    side: 'Long',
    qty: 2,
    entry: 20418.25,
    stop: 20402.25,
    target: 20450.25,
    risk: 64,
    reward: 128,
    playbook: 'A · 15M engulf at pre-marked zone'
  },
  playbooks: [['A', '15M engulf at pre-marked zone', true, false], ['B', 'London sweep + reclaim', true, true], ['C', 'ADX long-only breakout', false, true], ['D', 'NY open drive', false, true]],
  framework: [['HTF bias set (4H / 1H)', true], ['Zone pre-marked', true], ['Liquidity taken', false], ['5M confirmation', false], ['Risk inside cap', true]],
  monitors: [['Engulf 1H', 'on', '14:00 bullish'], ['Engulf 30M', 'on', '—'], ['Engulf 15M', 'on', '19:15 bearish'], ['Engulf 5M', 'off', '—'], ['FVG 30M', 'on', '30124–30126 (2.0 pt)'], ['SFP 30M', 'on', 'none since 13:30'], ['Power of 3 monitor', 'off', 'Accumulation']],
  brief: {
    range: 'Overnight range 20,371–20,448 (77 pt)',
    gap: 'No gap vs prior close',
    moves: 'MGC +0.6% at 06:10 IST, no follow-through',
    cross: 'ES and NQ aligned; DXY flat',
    events: 'CB Consumer Confidence 19:30 IST'
  },
  inTrade: {
    side: 'Long',
    qty: 2,
    entry: 20418.25,
    peakR: 1.4,
    givebackR: 0.6,
    thesis: 'Thesis intact: holding above the 15M zone',
    since: '19:26'
  },
  rules: [['Size cap', '4 per entry', '2/9/2026', 'After an 8-lot day: −$310'], ['Trades per day', '3', '31/8/2026', 'Scalper rulebook pinned'], ['Daily loss tiers', '−$200 / −$300 / −$400', '31/8/2026', 'Tighter scalper tiers'], ['Max hold', '900 s', '31/8/2026', ''], ['Session windows', 'London 13:30–15:00 · NY 19:00–21:00 IST', '22/9/2026', 'DST shift'], ['Cooldown after loss', '10 min', '14/9/2026', 'Revenge re-entry ×4']],
  mind: [['Armed', 'Second loss → stop for the day. Every Wick day this month came after loss #2.'], ['Note', 'I trade better with a 2-trade max.'], ['Armed', 'No trade in the first 5 min of NY.']],
  ladder: [['Rung 1', '2 MNQ', 'until +$500 cushion', '2'], ['Rung 2', '3 MNQ', 'after +$500', '—'], ['Rung 3', '4 MNQ', 'after payout #1', '—']],
  roadmap: [['Stage 1 — One Clean Rep', 'Day 23 of 30', 'Process score ≥ 70 for 10 sessions', 'current'], ['Stage 2 — Size the Winner, Not the Ego', 'locked', '3 weeks with 0 size breaches', 'locked'], ['Stage 3 — Funded Is a Different Sport', 'locked', 'Body or better 15 of 20 sessions', 'locked']],
  week: {
    key: '2026-W43',
    range: '19/10 — 25/10',
    verdict: '3 of 5 days broke a rule. The P&L is not the story; the process is.',
    kpis: [['Net', '$370', 'green'], ['Days', '5', ''], ['Trades', '12', ''], ['Biggest size', '4', ''], ['Clean days', '2/5', 'red'], ['Held fire', '0', '']],
    commit: 'Next week: stop after the second loss, every day.'
  },
  forensics: {
    coverage: '7 of 93 trades have MAE/MFE · 93 have entry + side · 7 have post-exit data',
    rows: [['24/10', '10:42', 'LONG', 2, 60, '4m 10s', 12, 38], ['24/10', '11:15', 'LONG', 2, 120, '9m 02s', 8, 61], ['23/10', '19:08', 'SHORT', 2, -40, '3m 33s', 24, 6], ['23/10', '19:31', 'LONG', 1, 40, '12m 40s', 5, 22]]
  },
  lifetime: {
    accounts: 9,
    days: 61,
    net: -340,
    best: '+$735 (Apex 1, 9/7/2026)'
  },
  hud: 'LIVE · ✓ CLEAR — 2/3 trades · stop −$300 · ratchet −$300 · size 2/4 · vol 0/36 · score 88 · broker 2 = tracked 2'
});
Object.assign(window.PP, {
  // instruments the user watches/trades (futures for beta; forex coming soon)
  instruments: [{
    sym: 'MNQ',
    name: 'Micro Nasdaq-100',
    group: 'futures',
    tick: 0.25,
    pv: 2,
    watch: true
  }, {
    sym: 'MES',
    name: 'Micro S&P 500',
    group: 'futures',
    tick: 0.25,
    pv: 1.25,
    watch: true
  }, {
    sym: 'MGC',
    name: 'Micro Gold',
    group: 'futures',
    tick: 0.1,
    pv: 10,
    watch: true
  }, {
    sym: 'NQ',
    name: 'E-mini Nasdaq-100',
    group: 'futures',
    tick: 0.25,
    pv: 20,
    watch: false
  }, {
    sym: 'ES',
    name: 'E-mini S&P 500',
    group: 'futures',
    tick: 0.25,
    pv: 50,
    watch: false
  }, {
    sym: 'GC',
    name: 'Gold',
    group: 'futures',
    tick: 0.1,
    pv: 100,
    watch: false
  }],
  activeInstrument: 'MNQ',
  assetClass: 'futures',
  // 'forex' is coming soon
  // prop-firm directory — handy reference inside Rules
  firms: [{
    name: 'Apex',
    type: 'futures',
    model: '1-step · EOD trailing DD',
    sizes: '25K–300K',
    payout: '90% first $25k',
    note: 'Trailing threshold freezes once you reach starting balance + drawdown.'
  }, {
    name: 'Topstep',
    type: 'futures',
    model: '1-step Combine · EOD trailing',
    sizes: '50K–150K',
    payout: '100% first $10k',
    note: 'Consistency rule: no single day > 50% of total profit.'
  }, {
    name: 'Tradeify',
    type: 'futures',
    model: 'Instant / 1-step · EOD',
    sizes: '25K–100K',
    payout: '90%',
    note: 'Static and trailing versions.'
  }, {
    name: 'Breakout',
    type: 'futures',
    model: '1-step · intraday DD',
    sizes: '25K–100K',
    payout: '90%',
    note: 'No daily loss limit on some plans.'
  }, {
    name: 'FTMO',
    type: 'forex',
    model: '2-step Challenge+Verification',
    sizes: '$10K–$200K',
    payout: '80–90%',
    note: 'Forex/CFD. Max daily loss 5%, max loss 10%.'
  }, {
    name: 'The Funded Trader',
    type: 'forex',
    model: '1 / 2-step · scaling',
    sizes: '$25K–$400K',
    payout: '80–90%',
    note: 'Forex/CFD. Weekend holding varies by plan.'
  }, {
    name: 'MyForexFunds-style',
    type: 'forex',
    model: 'Rapid / Evaluation',
    sizes: '$10K–$300K',
    payout: 'up to 90%',
    note: 'Forex/CFD. Coming to the app later.'
  }],
  // prop-firm basics every new trader should know
  basics: [['Evaluation', 'A paid test. Hit a profit target without breaching the drawdown or daily-loss limits, and you get a funded account.'], ['Drawdown', 'The floor your balance may never touch. EOD trailing drawdown moves up with your end-of-day balance until it locks at start+buffer; intraday trails live.'], ['Daily loss limit', 'A separate wall that ends your day (not the account) if you lose too much in one session.'], ['Profit target', 'The number that clears the eval, fixed by firm and account size.'], ['Payout', 'Your share of profit on a funded account. Often 80–90%, with a first-withdrawal minimum and a consistency rule.'], ['Consistency rule', 'Many firms void a payout if one day is too large a share of total profit. Steady beats spiky.'], ['Reset', 'Paying to restart a failed eval instead of buying a new one.']],
  // what Jessi can answer about the industry (beyond the running account)
  faq: [['what is an evaluation', 'An evaluation is a paid test from a prop firm. You trade their rules to a profit target without breaching drawdown; pass and you get a funded account. It is the first box in your loop — spend less time here and recover its cost.'], ['what is trailing drawdown', 'End-of-day trailing drawdown moves your floor up with each day\'s closing balance until it locks at your starting balance plus the buffer. Intraday trailing moves live with your peak. It is the wall that kills the account — I keep the cushion to it in front of you all day.'], ['daily loss limit', 'A separate wall from the drawdown. It pauses your day when you lose too much in one session but does not fail the account. On this app it is the day stop in your left panel.'], ['consistency rule', 'Many firms void a payout if a single day is more than ~30–50% of your total profit. It rewards steady days — which is also what Maru rewards.'], ['which firm', 'I stay neutral on firms and never pick one for a commission. The Rules tab lists the common futures and forex firms with their models; partner offers, if any, live only on the labelled Partners shelf.'], ['forex', 'Forex/CFD prop firms (FTMO, The Funded Trader and similar) work on percentage drawdown instead of a dollar trailing threshold. Support is coming to the app — the Accounts tab already lets you see where it will live.'], ['payout', 'A payout is your share of funded profit, usually 80–90%, with a first-withdrawal minimum. Recovery % up top is payouts received against fees spent; at 100% the next account is free.']]
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-data.js", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-journal.jsx
try { (() => {
// Journal tab: every trade in one place. Scope (this account / Lifetime), period, stats in several views, single-trade detail.
const JACC = ['Lucid A', 'Lucid B', 'Apex C', 'TS 1', 'Apex 1'];
function buildTrades() {
  const out = [];
  let id = 1;
  const pbs = ['A', 'B', 'A', 'C'],
    mis = ['—', 'cut winner early', 'revenge re-entry', 'oversized', 'moved stop', '—', '—'];
  PP.days.forEach((d, di) => {
    const n = d.n;
    let left = d.pnl;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      const p = last ? left : Math.round(d.pnl / n + (i % 2 ? -1 : 1) * (20 + (di * 7 + i * 13) % 40));
      left -= last ? 0 : p;
      const side = (di + i) % 3 ? 'Long' : 'Short',
        qty = Math.min(d.maxSize, 1 + (di + i) % 3),
        entry = 20300 + (di * 37 + i * 19) % 220 + .25 * ((di + i) % 4),
        pts = p / (2 * qty);
      const h = 10 + (di * 3 + i * 2) % 10,
        m = (di * 11 + i * 17) % 60;
      out.push({
        id: id++,
        date: d.d,
        dow: d.dow,
        time: String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'),
        side,
        qty,
        sym: ['MNQ', 'MES', 'MGC', 'NQ', 'ES', 'MNQ', 'MGC'][(di + i) % 7],
        entry,
        exit: entry + (side === 'Long' ? pts : -pts),
        pnl: p,
        hold: 2 + (di + i * 3) % 14 + 'm ' + String((di * 7 + i) % 60).padStart(2, '0') + 's',
        mae: 4 + (di + i * 5) % 20,
        mfe: 6 + (di * 2 + i * 3) % 40,
        pb: pbs[(di + i) % 4],
        mistake: p < 0 ? mis[(di + i) % 7] : '—',
        mood: d.disc > 80 ? 'focused' : 'rushed',
        acct: di < 6 ? 'Apex C' : 'Lucid A',
        h5: p + ((di + i) % 2 ? 30 : -20),
        h2: p + ((di + i) % 3 ? -60 : 90),
        eod: p + ((di + i) % 4 ? 120 : -80)
      });
    }
  });
  return out.reverse();
}
function Bars({
  data,
  label
}) {
  const mx = Math.max(...data.map(d => Math.abs(d[1])), 1);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginBottom: 8
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      height: 110
    }
  }, data.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      height: '100%',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 50,
      display: 'flex',
      alignItems: 'flex-end',
      width: '100%'
    }
  }, v > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: v / mx * 50,
      background: 'var(--green)',
      borderRadius: '2px 2px 0 0'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 50,
      width: '100%'
    }
  }, v < 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: -v / mx * 50,
      background: 'var(--red)',
      borderRadius: '0 0 2px 2px'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      color: 'var(--text-dim)',
      marginTop: 3
    }
  }, k)))));
}
function TradeDetail({
  t,
  onClose,
  notify
}) {
  const d = PP.days.find(x => x.d === t.date) || {};
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 340,
      flex: 'none',
      borderLeft: v2.line,
      padding: '18px 20px',
      overflow: 'auto',
      background: 'var(--panel)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      flex: 1
    }
  }, "Trade #", t.id, " \xB7 ", t.acct), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 19,
      marginTop: 2
    }
  }, t.side, " ", t.qty, " ", t.sym), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k
    }
  }, t.dow, " ", t.date, " \xB7 ", t.time, " IST \xB7 Playbook ", t.pb), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.mono,
      fontSize: 30,
      fontWeight: 600,
      color: pc(t.pnl),
      margin: '12px 0'
    }
  }, fmtS(t.pnl)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px 14px'
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Entry",
    value: t.entry.toFixed(2),
    size: 14
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Exit",
    value: t.exit.toFixed(2),
    size: 14
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Hold",
    value: t.hold,
    size: 14
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Size",
    value: t.qty + ' / cap 4',
    size: 14
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "MAE",
    value: t.mae + ' pt',
    color: "var(--red)",
    size: 14
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "MFE",
    value: t.mfe + ' pt',
    color: "var(--green)",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: v2.line,
      marginTop: 14,
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginBottom: 6
    }
  }, "If held"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 8
    }
  }, [['+5 min', t.h5], ['+2 h', t.h2], ['To EOD', t.eod]].map(([l, v]) => /*#__PURE__*/React.createElement(Figure, {
    key: l,
    label: l,
    value: fmtS(v),
    color: pc(v),
    size: 13
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: v2.line,
      marginTop: 14,
      paddingTop: 12,
      display: 'grid',
      gap: 10
    }
  }, [['State of mind', ['calm', 'focused', 'rushed', 'frustrated', 'revenge', 'fearful', 'overconfident'], t.mood], ['Followed plan', ['yes', 'partly', 'no'], t.mistake === '—' ? 'yes' : 'partly'], ['Main mistake', ['—', 'overtraded', 'revenge re-entry', 'oversized', 'moved stop', 'cut winner early', 'held loser', 'traded both sides', 'no pre-marked zone', 'traded outside session', 'chased entry'], t.mistake]].map(([l, o, v]) => /*#__PURE__*/React.createElement("label", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, l), /*#__PURE__*/React.createElement("select", {
    defaultValue: v,
    style: vin
  }, o.map(x => /*#__PURE__*/React.createElement("option", {
    key: x
  }, x))))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, "Note"), /*#__PURE__*/React.createElement("textarea", {
    rows: "2",
    style: vin,
    placeholder: "What did you see?"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, "Screenshots"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, [1, 2].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 72,
      height: 48,
      border: '1px dashed var(--border2)',
      borderRadius: 'var(--radius-tile)',
      display: 'grid',
      placeItems: 'center',
      ...v2.k,
      fontSize: 10
    }
  }, "chart ", i)), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Screenshot added.'),
    style: {
      width: 48,
      height: 48,
      border: '1px dashed var(--border2)',
      borderRadius: 'var(--radius-tile)',
      background: 'none',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, "\uFF0B"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Trade note saved.'),
    style: v2.link
  }, "\uD83D\uDCDD Save"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Analysing this trade as a good-trade example.'),
    style: v2.link
  }, "\u2605 Analyze"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Exit 20419.00 drawn on the chart.'),
    style: v2.link
  }, "\uD83D\uDCCD Show on chart"))), d.d && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: v2.line,
      marginTop: 14,
      paddingTop: 12,
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "That day: ", fmtS(d.pnl), " over ", d.n, " trades \xB7 ", /*#__PURE__*/React.createElement(FormTag, {
    form: maruForm(d)
  }))));
}
function Journal2({
  notify,
  acct
}) {
  const all = React.useMemo(buildTrades, []);
  const [scope, setScope] = React.useState('account');
  const cur = acct && acct.name || 'Lucid A';
  const [period, setPeriod] = React.useState('month');
  const [view, setView] = React.useState('calendar');
  const [side, setSide] = React.useState('all');
  const [res, setRes] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [sym, setSym] = React.useState('all');
  const [sel, setSel] = React.useState(null);
  let rows = scope === 'account' ? all.filter(t => t.acct === cur) : all;
  if (period === 'day') rows = rows.filter(t => t.date === all[0].date);
  if (period === 'week') rows = rows.filter(t => +t.date.split('/')[0] >= 19);
  if (side !== 'all') rows = rows.filter(t => t.side === side);
  if (sym !== 'all') rows = rows.filter(t => t.sym === sym);
  if (res !== 'all') rows = rows.filter(t => res === 'win' ? t.pnl > 0 : t.pnl < 0);
  if (q) rows = rows.filter(t => (t.mistake + t.pb + t.sym + t.date + t.mood).toLowerCase().includes(q.toLowerCase()));
  if (scope === 'account' && !rows.length && period === 'all') return /*#__PURE__*/React.createElement(EmptyState, {
    title: 'No trades on ' + cur + ' yet',
    body: "Trades on this account appear here as they're logged. Turn on Lifetime to see every account together."
  });
  const net = rows.reduce((a, t) => a + t.pnl, 0),
    w = rows.filter(t => t.pnl > 0),
    l = rows.filter(t => t.pnl < 0),
    gw = w.reduce((a, t) => a + t.pnl, 0),
    gl = -l.reduce((a, t) => a + t.pnl, 0);
  const byDay = ['Mo', 'Tu', 'We', 'Th', 'Fr'].map(k => [k, rows.filter(t => t.dow === k).reduce((a, t) => a + t.pnl, 0)]);
  const byHour = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(h => [h, rows.filter(t => +t.time.slice(0, 2) === h).reduce((a, t) => a + t.pnl, 0)]);
  const dayRows = PP.days.filter(d => period !== 'week' || +d.d.split('/')[0] >= 19);
  const sum = [['Net P&L', fmtS(net), pc(net)], ['Trades', rows.length], ['Win rate', rows.length ? Math.round(w.length / rows.length * 100) + '%' : '—'], ['Profit factor', gl ? (gw / gl).toFixed(2) : '—'], ['Avg win', w.length ? fmt(Math.round(gw / w.length)) : '—', 'var(--green)'], ['Avg loss', l.length ? fmt(-Math.round(gl / l.length)) : '—', 'var(--red)'], ['Expectancy', rows.length ? fmtS(Math.round(net / rows.length)) : '—'], ['Largest win', w.length ? fmt(Math.max(...w.map(t => t.pnl))) : '—']];
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "journal",
    style: {
      display: 'flex',
      gap: 0,
      margin: '0 -32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '18px 0 12px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      whiteSpace: 'nowrap'
    }
  }, scope === 'lifetime' ? 'Lifetime · all accounts' : cur), /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'day',
      label: 'Day'
    }, {
      value: 'week',
      label: 'Week'
    }, {
      value: 'month',
      label: 'Month'
    }, {
      value: 'all',
      label: 'All'
    }],
    value: period,
    onChange: setPeriod
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    "data-tour": "lifetime",
    onClick: () => {
      setScope(scope === 'lifetime' ? 'account' : 'lifetime');
      setSel(null);
    },
    title: "Every account together, read-only. Off = only the account you are trading.",
    style: {
      ...v2.chip,
      borderColor: scope === 'lifetime' ? 'var(--accent)' : 'var(--border)',
      background: scope === 'lifetime' ? 'var(--accent-dim)' : 'var(--surface)'
    }
  }, /*#__PURE__*/React.createElement(VToggle, {
    on: scope === 'lifetime',
    onChange: () => {},
    label: "Lifetime"
  }), "Lifetime")), scope === 'lifetime' && /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      margin: '-4px 0 10px'
    }
  }, "Read-only \xB7 ", JACC.length, " accounts together, boundaries marked. Turn off to return to ", cur, "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: '14px 18px',
      padding: '6px 0 18px',
      borderBottom: v2.line
    }
  }, sum.map(([k, v, c]) => /*#__PURE__*/React.createElement(Figure, {
    key: k,
    label: k,
    value: v,
    color: c,
    size: 17
  }))), (() => {
    const td = all.filter(t => t.date === all[0].date && (scope === 'lifetime' || t.acct === cur));
    const insts = [...new Set(td.map(t => t.sym))];
    const tot = td.reduce((a, t) => a + t.pnl, 0);
    return td.length ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        flexWrap: 'wrap',
        margin: '14px 0 2px',
        padding: '10px 14px',
        border: '1px solid var(--border)',
        borderLeft: '3px solid var(--accent)',
        borderRadius: 'var(--radius-tile)',
        background: 'var(--surface)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        fontSize: 13,
        fontWeight: 600
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "rf-read",
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: 'var(--green)'
      }
    }), "Running day \xB7 ", all[0].date), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12.5,
        color: 'var(--text-mid)'
      }
    }, td.length, " trades \xB7 ", insts.join(', ')), /*#__PURE__*/React.createElement("span", {
      style: {
        ...v2.mono,
        fontWeight: 700,
        color: pc(tot)
      }
    }, fmtS(tot)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        ...cl.k
      }
    }, "live \u2014 updates as trades close")) : null;
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '16px 0 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Performance"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'calendar',
      label: 'Calendar'
    }, {
      value: 'marus',
      label: 'Marus'
    }, {
      value: 'equity',
      label: 'Equity'
    }, {
      value: 'weekday',
      label: 'By weekday'
    }, {
      value: 'hour',
      label: 'By hour'
    }],
    value: view,
    onChange: setView,
    size: 11
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 18,
      borderBottom: v2.line,
      minHeight: 130
    }
  }, view === 'calendar' ? /*#__PURE__*/React.createElement(Calendar, {
    days: dayRows
  }) : view === 'marus' ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      overflowX: 'auto'
    }
  }, dayRows.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.d,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 80,
    eyes: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      color: 'var(--text-dim)'
    }
  }, d.d.split('/')[0])))) : view === 'equity' ? /*#__PURE__*/React.createElement(Equity, {
    days: dayRows
  }) : view === 'weekday' ? /*#__PURE__*/React.createElement(Bars, {
    data: byDay,
    label: "P&L by weekday"
  }) : /*#__PURE__*/React.createElement(Bars, {
    data: byHour,
    label: "P&L by hour (IST)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '16px 0 10px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Every trade"), /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, rows.length, " shown"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'all',
      label: 'All'
    }, {
      value: 'Long',
      label: 'Long'
    }, {
      value: 'Short',
      label: 'Short'
    }],
    value: side,
    onChange: setSide,
    size: 11
  }), /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'all',
      label: 'All'
    }, {
      value: 'win',
      label: 'Wins'
    }, {
      value: 'loss',
      label: 'Losses'
    }],
    value: res,
    onChange: setRes,
    size: 11
  }), /*#__PURE__*/React.createElement(VSeg, {
    options: ['all'].concat([...new Set(rows.concat(all).map(t => t.sym))].slice(0, 6)),
    value: sym,
    onChange: setSym,
    size: 11
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search mistake, playbook\u2026",
    style: {
      ...vin,
      width: 180,
      height: 30
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: 420,
      overflow: 'auto',
      border: v2.line,
      borderRadius: 'var(--radius-card)'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12.5,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", {
    style: {
      position: 'sticky',
      top: 0,
      background: 'var(--surface)'
    }
  }, /*#__PURE__*/React.createElement("tr", null, ['Date', 'Time', 'Side', 'Qty', 'Sym', 'Entry', 'Exit', 'P&L', 'Hold', 'MAE', 'MFE', 'Pb', 'Mistake'].concat(scope === 'lifetime' ? ['Account'] : []).map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      ...vlbl,
      textAlign: ['Qty', 'Entry', 'Exit', 'P&L', 'MAE', 'MFE'].includes(h) ? 'right' : 'left',
      padding: '8px 8px',
      borderBottom: v2.line,
      whiteSpace: 'nowrap',
      marginBottom: 0
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((t, i) => {
    const boundary = scope === 'lifetime' && i > 0 && rows[i - 1].acct !== t.acct;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: t.id
    }, boundary && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
      colSpan: "14",
      style: {
        padding: '6px 8px',
        background: 'var(--surface2)',
        ...v2.k,
        fontSize: 10.5,
        letterSpacing: '.06em',
        textTransform: 'uppercase'
      }
    }, "\u2014 ", t.acct, " \u2014")), /*#__PURE__*/React.createElement("tr", {
      onClick: () => setSel(t),
      style: {
        cursor: 'pointer',
        background: sel && sel.id === t.id ? 'var(--accent-dim)' : 'transparent',
        borderBottom: v2.line
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        whiteSpace: 'nowrap'
      }
    }, t.date), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        ...v2.mono
      }
    }, t.time), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px'
      }
    }, t.side), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right'
      }
    }, t.qty), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px'
      }
    }, t.sym), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right',
        ...v2.mono
      }
    }, t.entry.toFixed(2)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right',
        ...v2.mono
      }
    }, t.exit.toFixed(2)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right',
        ...v2.mono,
        color: pc(t.pnl),
        fontWeight: 600
      }
    }, fmtS(t.pnl)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        whiteSpace: 'nowrap'
      }
    }, t.hold), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right',
        ...v2.mono
      }
    }, t.mae), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        textAlign: 'right',
        ...v2.mono
      }
    }, t.mfe), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px'
      }
    }, t.pb), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        color: t.mistake === '—' ? 'var(--text-dim)' : 'var(--text)',
        whiteSpace: 'nowrap'
      }
    }, t.mistake), scope === 'lifetime' && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '7px 8px',
        whiteSpace: 'nowrap'
      }
    }, t.acct)));
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      padding: '12px 0 24px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Broker export compared: 0 differences.'),
    style: v2.link
  }, "\u25A4 Import / reconcile broker export"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Exported ' + rows.length + ' trades to CSV.'),
    style: v2.link
  }, "\u21E9 Export CSV"))), sel && /*#__PURE__*/React.createElement(TradeDetail, {
    t: sel,
    onClose: () => setSel(null),
    notify: notify
  }));
}
Object.assign(window, {
  Journal2
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-journal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-left.jsx
try { (() => {
// v2 left panel (same 290px): cushion · since last exit · Today / Account / No-trade rows · Maru · actions
function VRow({
  label,
  value,
  valueColor,
  sub,
  tone,
  open,
  onToggle,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: v2.line
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    "aria-expanded": open,
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 12px',
      alignItems: 'center',
      gap: 8,
      width: '100%',
      padding: '11px 0',
      background: 'none',
      border: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 13,
      fontWeight: 600,
      color: valueColor || 'var(--text)'
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      transform: open ? 'rotate(90deg)' : 'none',
      transition: 'transform .15s'
    }
  }, "\u203A"), sub && !open && /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: '1/-1',
      fontSize: 11.5,
      color: tone === 'alert' ? 'var(--red)' : 'var(--text-dim)',
      marginTop: -4
    }
  }, sub)), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 14px'
    }
  }, children));
}
function VKV({
  k,
  v,
  c,
  ctl
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      padding: '4px 0',
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, k), ctl || /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      color: c || 'var(--text)'
    }
  }, v));
}
function VStep({
  v,
  dec,
  inc,
  label
}) {
  const b = {
    width: 22,
    height: 22,
    borderRadius: 'var(--radius-tile)',
    border: v2.line,
    background: 'var(--surface)',
    color: 'var(--text-mid)',
    cursor: 'pointer',
    fontFamily: 'inherit',
    padding: 0
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": 'Lower ' + label,
    onClick: dec,
    style: b
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      minWidth: 42,
      textAlign: 'center',
      fontSize: 12.5
    }
  }, v), /*#__PURE__*/React.createElement("button", {
    "aria-label": 'Raise ' + label,
    onClick: inc,
    style: b
  }, "+"));
}
function V2Left({
  acct,
  stage,
  state,
  today,
  onEndSession,
  onEndDay,
  onMarkExit,
  onAccountAction,
  onNewsChart,
  hidden,
  who = 'YOU',
  setWho
}) {
  const terms = PP.terms[acct.size] || PP.terms['50K'];
  const P = PP.dayPlan;
  const breached = state === 'breached',
    empty = state === 'empty';
  const bal = empty ? terms.start : state === 'near' ? 48730 : breached ? 47960 : acct.balance;
  const floor = empty ? terms.start - 2000 : 48420,
    cushion = bal - floor;
  const [open, setOpen] = React.useState(null);
  const tg = k => setOpen(open === k ? null : k);
  const [cap, setCap] = React.useState(P.sizeCap),
    [done, setDone] = React.useState(P.doneAt),
    [streak, setStreak] = React.useState(P.streakGate),
    [days, setDays] = React.useState(7);
  const go = state === 'normal' || state === 'corrected';
  const X = PP.lastExit;
  if (hidden) return null;
  return /*#__PURE__*/React.createElement("aside", {
    "data-tour": "left",
    style: {
      width: 290,
      flex: 'none',
      background: 'var(--panel)',
      borderRight: v2.line,
      display: 'flex',
      flexDirection: 'column',
      padding: '18px 18px 14px',
      overflow: 'auto',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-tour": "who",
    title: who === 'PARTNER' ? 'PARTNER: the app proposes tickets; nothing is sent without your click.' : 'YOU: you place every trade.',
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(VSeg, {
    options: ['YOU', 'PARTNER'],
    value: who,
    onChange: setWho || (() => {}),
    size: 11
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      lineHeight: 1.2
    }
  }, who === 'PARTNER' ? 'tickets need your click' : 'you place trades')), /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, "Cushion to floor"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.mono,
      fontSize: 32,
      fontWeight: 600,
      lineHeight: 1.1,
      marginTop: 2,
      color: breached ? 'var(--red)' : cushion < 500 ? 'var(--amber)' : 'var(--text)'
    }
  }, state === 'loading' ? '—' : fmt(Math.max(0, cushion))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      background: 'var(--surface3)',
      borderRadius: 4,
      marginTop: 10,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: Math.max(0, Math.min(100, cushion / 20)) + '%',
      height: '100%',
      background: breached ? 'var(--red)' : cushion < 500 ? 'var(--amber)' : 'var(--green)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 5
    }
  }, breached ? 'Breached · read-only' : cushion < 500 ? 'Close to floor · smallest size' : 'of $2,000 EOD drawdown'), state === 'corrected' && /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 8,
      color: 'var(--text-mid)'
    }
  }, "\u270E Balance corrected from the ledger ($50,460 \u2192 $50,420)."), /*#__PURE__*/React.createElement("div", {
    "data-tour": "last-exit",
    style: {
      marginTop: 16,
      padding: '12px 0 12px 12px',
      borderLeft: '2px solid var(--accent)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)'
    }
  }, "Since your last exit"), empty ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-dim)',
      marginTop: 4
    }
  }, "No reading yet \u2014 nothing has closed.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      lineHeight: 1.35,
      marginTop: 4
    }
  }, X.verdict, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--text-mid)'
    }
  }, X.score)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)',
      marginTop: 3,
      ...v2.mono
    }
  }, X.detail), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      marginTop: 3,
      ...v2.mono
    }
  }, X.money), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)',
      marginTop: 3
    }
  }, X.bias), /*#__PURE__*/React.createElement("button", {
    onClick: onMarkExit,
    style: {
      ...v2.link,
      marginTop: 6,
      fontSize: 12
    }
  }, "\uD83D\uDCCD Mark exit on chart"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 0',
      borderTop: v2.line,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: empty ? '' : 'maru-live',
    style: {
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: empty ? 0 : today.pnl,
    peak: empty ? 0 : today.peak,
    trough: empty ? 0 : today.trough,
    height: 58,
    elder: empty,
    live: !empty
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, "Today"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.mono,
      fontSize: 19,
      fontWeight: 600,
      color: empty ? 'var(--text-dim)' : pc(today.pnl)
    }
  }, empty ? '$0' : fmtS(today.pnl)), /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, empty ? 'No trades yet' : today.n + ' of ' + P.maxTrades + ' trades'))), /*#__PURE__*/React.createElement(VRow, {
    label: /*#__PURE__*/React.createElement(React.Fragment, null, "Day plan ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9.5,
        fontWeight: 800,
        letterSpacing: '.06em',
        padding: '1px 6px',
        borderRadius: 5,
        border: '1px solid ' + (go ? 'var(--green)' : breached ? 'var(--red)' : 'var(--amber)'),
        color: go ? 'var(--green)' : breached ? 'var(--red)' : 'var(--amber)'
      }
    }, go ? 'GO' : breached ? 'NO-GO' : 'PENDING')),
    value: 'cap ' + cap,
    sub: 'Done at ' + fmt(done) + ' · ' + P.stopsLeft + ' stops left',
    open: open === 'plan',
    onToggle: () => tg('plan')
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      margin: '2px 0 8px'
    }
  }, Array.from({
    length: P.maxTrades
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 5,
      borderRadius: 3,
      background: i < today.n ? 'var(--text)' : 'var(--surface3)'
    }
  }))), /*#__PURE__*/React.createElement(VKV, {
    k: "Size cap",
    ctl: /*#__PURE__*/React.createElement(VStep, {
      v: cap,
      label: "size cap",
      dec: () => setCap(Math.max(2, cap - 1)),
      inc: () => setCap(Math.min(6, cap + 1))
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      marginTop: -2,
      marginBottom: 4
    }
  }, "2\u20136 per entry \xB7 6 is the hard ceiling"), /*#__PURE__*/React.createElement(VKV, {
    k: "Day done at",
    ctl: /*#__PURE__*/React.createElement(VStep, {
      v: '$' + done,
      label: "satisfaction",
      dec: () => setDone(Math.max(50, done - 50)),
      inc: () => setDone(done + 50)
    })
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Satisfaction",
    v: P.satisfaction
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Eval chunk",
    ctl: /*#__PURE__*/React.createElement(VStep, {
      v: days + 'd',
      label: "plan days",
      dec: () => setDays(Math.max(1, days - 1)),
      inc: () => setDays(days + 1)
    })
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Stops left",
    v: P.stopsLeft
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Streak gate",
    ctl: /*#__PURE__*/React.createElement(VStep, {
      v: streak,
      label: "streak gate",
      dec: () => setStreak(Math.max(1, streak - 1)),
      inc: () => setStreak(streak + 1)
    })
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Payout watch",
    v: P.payoutWatch
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Size",
    v: P.size + ' micros'
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Break",
    v: P.brk
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      marginTop: 6
    }
  }, "Buttons only ask \u2014 the server clamps every number.")), /*#__PURE__*/React.createElement(VRow, {
    label: "Account",
    value: fmt(bal),
    sub: 'Floor ' + fmt(floor) + ' · target ' + fmt(terms.target),
    open: open === 'acct',
    onToggle: () => tg('acct')
  }, /*#__PURE__*/React.createElement(VKV, {
    k: "Balance",
    v: fmt(bal)
  }), /*#__PURE__*/React.createElement(VKV, {
    k: stage === 'FUNDED' ? 'Hard floor' : 'DD floor',
    v: fmt(floor)
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Target",
    v: fmt(terms.target),
    c: "var(--green)"
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Day cap",
    v: fmt(terms.dayCap)
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Day stop",
    v: "\u2212$300",
    c: "var(--red)"
  }), stage === 'FUNDED' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(VKV, {
    k: "Buffer",
    v: fmt(Math.max(0, bal - terms.start))
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Next payout",
    v: fmt(terms.start + 2000)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      margin: '10px 0 6px'
    }
  }, "Acts on ", acct.name, " (slot ", acct.slot, ")"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, (stage === 'FUNDED' ? [['First payout', 'ok'], ['Funded breached', 'bad']] : [['Cleared → Funded', 'ok'], ['Eval breached', 'bad']]).map(([l, t]) => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => onAccountAction(l),
    style: {
      ...v2.chip,
      height: 28,
      fontSize: 11.5,
      color: t === 'bad' ? 'var(--red)' : 'var(--text)',
      borderColor: t === 'bad' ? 'color-mix(in srgb,var(--red) 50%,transparent)' : 'var(--border)'
    }
  }, l)))), /*#__PURE__*/React.createElement(VRow, {
    label: "No-trade windows",
    value: "19:30",
    valueColor: "var(--red)",
    sub: "CB Consumer Confidence today \xB7 6 more this week",
    open: open === 'news',
    onToggle: () => tg('news')
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      ...v2.link,
      fontSize: 12
    }
  }, "\u21BB Refresh"), /*#__PURE__*/React.createElement("button", {
    onClick: onNewsChart,
    style: {
      ...v2.link,
      fontSize: 12
    }
  }, "\uD83D\uDCCD Mark on chart")), PP.news.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.day,
    style: {
      marginBottom: 8,
      opacity: d.past ? .45 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: d.today ? 'var(--text)' : 'var(--text-dim)'
    }
  }, d.day, d.today ? ' · today' : ''), d.items.length ? d.items.map(([n, t]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12,
      padding: '3px 0',
      color: d.today ? 'var(--red)' : 'var(--text-mid)'
    }
  }, /*#__PURE__*/React.createElement("span", null, n), /*#__PURE__*/React.createElement("span", {
    style: v2.mono
  }, t))) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-dim)',
      padding: '3px 0'
    }
  }, "Clear \u2014 not permission to trade")))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minHeight: 12
    }
  }), /*#__PURE__*/React.createElement("button", {
    "data-tour": "end",
    disabled: breached,
    onClick: onEndSession,
    style: {
      height: 40,
      flexShrink: 0,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontFamily: 'inherit',
      fontWeight: 600,
      fontSize: 13,
      cursor: 'pointer',
      opacity: breached ? .4 : 1
    }
  }, "\u25A0 End session"), /*#__PURE__*/React.createElement("button", {
    disabled: breached,
    onClick: onEndDay,
    style: {
      ...v2.link,
      flexShrink: 0,
      marginTop: 10,
      alignSelf: 'center',
      opacity: breached ? .4 : 1
    }
  }, "\uD83D\uDCC1 End day & save snapshot"));
}
Object.assign(window, {
  V2Left,
  VRow,
  VKV,
  VStep
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-left.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-shell.jsx
try { (() => {
// v2 shell: primitives, title bar, alarms, toasts, settings, day recap, in-trade strip, Jessi dock.
const v2 = {
  line: '1px solid var(--border)',
  k: {
    fontSize: 11.5,
    color: 'var(--text-dim)'
  },
  mono: {
    fontFamily: 'var(--font-mono)',
    fontVariantNumeric: 'tabular-nums'
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    height: 30,
    padding: '0 10px',
    borderRadius: 'var(--radius-btn)',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 12,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    flex: 'none'
  },
  link: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: 'var(--text-mid)',
    fontFamily: 'inherit',
    fontSize: 12.5,
    cursor: 'pointer',
    textDecoration: 'underline',
    textDecorationColor: 'var(--border2)',
    textUnderlineOffset: 3
  }
};
const vstate = {
  armed: 'var(--green)',
  ok: 'var(--green)',
  alarm: 'var(--amber)',
  blind: 'var(--red)',
  off: 'var(--text-dim)',
  dead: 'var(--red)'
};
function VDot({
  c,
  pulse
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: c,
      flex: 'none',
      animation: pulse ? 'rf-pulse 1.6s ease-in-out infinite' : 'none'
    }
  });
}
function Fold({
  title,
  aside,
  defaultOpen = false,
  children,
  done,
  sub
}) {
  const [o, setO] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: v2.line
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: () => setO(!o),
    onKeyDown: e => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && (e.preventDefault(), setO(!o)),
    "aria-expanded": o,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      padding: '13px 0',
      color: 'var(--text)',
      cursor: 'pointer',
      userSelect: 'none'
    }
  }, done != null && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 4,
      border: '1.5px solid ' + (done ? 'var(--green)' : 'var(--border2)'),
      background: done ? 'var(--green)' : 'transparent',
      color: 'var(--surface)',
      fontSize: 10,
      display: 'grid',
      placeItems: 'center',
      flex: 'none'
    }
  }, done ? '✓' : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      flex: 'none'
    }
  }, title), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      minWidth: 0
    }
  }, sub), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), aside, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      transform: o ? 'rotate(90deg)' : 'none',
      transition: 'transform .15s',
      flex: 'none'
    }
  }, "\u203A")), o && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 16px'
    }
  }, children));
}
function VToggle({
  on,
  onChange,
  label
}) {
  return /*#__PURE__*/React.createElement("button", {
    role: "switch",
    "aria-checked": on,
    "aria-label": label,
    onClick: () => onChange(!on),
    style: {
      width: 32,
      height: 18,
      borderRadius: 10,
      border: 'none',
      padding: 2,
      background: on ? 'var(--accent)' : 'var(--surface3)',
      cursor: 'pointer',
      flex: 'none',
      display: 'flex',
      justifyContent: on ? 'flex-end' : 'flex-start',
      transition: 'background .15s'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      borderRadius: '50%',
      background: 'var(--surface)'
    }
  }));
}
function VSeg({
  options,
  value,
  onChange,
  size = 12
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      padding: 2,
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-btn)',
      flex: 'none'
    }
  }, options.map(o => {
    const v = o.value ?? o,
      l = o.label ?? o;
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      onClick: () => onChange(v),
      style: {
        fontFamily: 'inherit',
        fontSize: size,
        padding: '4px 10px',
        border: 'none',
        borderRadius: 'var(--radius-btn)',
        background: value === v ? 'var(--surface)' : 'transparent',
        color: value === v ? 'var(--text)' : 'var(--text-dim)',
        boxShadow: value === v ? '0 0 0 1px var(--border)' : 'none',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        fontWeight: value === v ? 600 : 400
      }
    }, l);
  }));
}
function VMenu({
  label,
  items,
  align = 'right',
  style
}) {
  const [o, setO] = React.useState(false);
  const [pos, setPos] = React.useState(null);
  const ref = React.useRef(null),
    btn = React.useRef(null),
    pop = React.useRef(null);
  const toggle = () => {
    if (!o && btn.current) {
      const r = btn.current.getBoundingClientRect();
      setPos({
        top: r.bottom + 6,
        left: r.left,
        right: innerWidth - r.right
      });
    }
    setO(!o);
  };
  React.useEffect(() => {
    if (!o) return;
    const f = e => {
      if (ref.current && !ref.current.contains(e.target) && pop.current && !pop.current.contains(e.target)) setO(false);
    };
    const k = e => e.key === 'Escape' && setO(false);
    document.addEventListener('mousedown', f);
    document.addEventListener('keydown', k);
    return () => {
      document.removeEventListener('mousedown', f);
      document.removeEventListener('keydown', k);
    };
  }, [o]);
  const W = 280;
  const left = pos ? align === 'right' ? Math.max(8, innerWidth - pos.right - W) : Math.min(pos.left, innerWidth - W - 8) : 0;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: btn,
    onClick: toggle,
    "aria-haspopup": "menu",
    "aria-expanded": o,
    style: {
      ...v2.chip,
      ...style
    }
  }, label), o && pos && ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    ref: pop,
    role: "menu",
    style: {
      position: 'fixed',
      top: pos.top,
      left,
      zIndex: 200,
      width: W,
      maxHeight: 'calc(100vh - ' + (pos.top + 12) + 'px)',
      overflow: 'auto',
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      padding: 6,
      fontFamily: 'var(--font-ui)',
      color: 'var(--text)'
    }
  }, items.map((it, i) => it === '-' ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '6px 0'
    }
  }) : it.head ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      ...v2.k,
      padding: '8px 10px 4px',
      fontSize: 10.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase'
    }
  }, it.head) : it.node ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '6px 10px'
    }
  }, it.node) : /*#__PURE__*/React.createElement("button", {
    key: i,
    role: "menuitem",
    onClick: () => {
      it.onClick && it.onClick();
      if (!it.keep) setO(false);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      padding: '8px 10px',
      border: 'none',
      borderRadius: 'var(--radius-tile)',
      background: 'none',
      color: it.danger ? 'var(--red)' : it.warn ? 'var(--amber)' : 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13,
      cursor: 'pointer',
      textAlign: 'left'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--surface2)',
    onMouseLeave: e => e.currentTarget.style.background = 'none'
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      textAlign: 'center',
      flex: 'none'
    }
  }, it.icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, it.label), it.hint && /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, it.hint)))), document.body));
}
function V2TopBar({
  acct,
  stage,
  onAccount,
  tab,
  setTab,
  tabs,
  price,
  clock,
  who,
  setWho,
  guards,
  setGuard,
  feed,
  setFeed,
  onSettings,
  notify,
  onTour,
  onFull,
  full,
  inst = 'MNQ',
  setInst,
  onFeedback
}) {
  const anyBad = guards.some(g => g.state === 'blind' || g.state === 'off');
  const [w, setW] = React.useState(innerWidth);
  React.useEffect(() => {
    const f = () => setW(innerWidth);
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);
  const wide = w >= 1280;
  const tabRow = /*#__PURE__*/React.createElement("nav", {
    "data-tour": "tabs",
    role: "tablist",
    style: {
      display: 'flex',
      gap: 2,
      flex: wide ? '1 0 auto' : '1',
      minWidth: wide ? 280 : 0,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      height: wide ? 52 : 40,
      padding: wide ? 0 : '0 12px'
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.value,
    role: "tab",
    "aria-selected": tab === t.value,
    title: t.hint,
    onClick: () => setTab(t.value),
    style: {
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: tab === t.value ? 600 : 400,
      padding: '0 11px',
      height: wide ? 52 : 40,
      border: 'none',
      borderBottom: '2px solid ' + (tab === t.value ? 'var(--accent)' : 'transparent'),
      background: 'none',
      color: tab === t.value ? 'var(--text)' : 'var(--text-dim)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      flex: 'none'
    }
  }, t.label)));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    style: {
      height: 52,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: wide ? 14 : 10,
      padding: '0 16px',
      borderBottom: v2.line,
      background: 'var(--panel)',
      minWidth: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(MaruMark, {
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 15
    }
  }, "PayoutPartner")), wide && /*#__PURE__*/React.createElement(VMenu, {
    label: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "rf-read",
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: 'var(--green)',
        flex: 'none'
      }
    }), /*#__PURE__*/React.createElement("b", {
      style: {
        fontFamily: 'var(--font-mono)'
      }
    }, inst), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-mid)'
      }
    }, price.toFixed(2))),
    align: "left",
    items: [{
      head: 'Reading now · click to switch'
    }, ...PP.instruments.filter(x => x.watch).map(x => ({
      icon: x.sym === inst ? '●' : '○',
      label: x.sym + ' · ' + x.name,
      hint: x.group,
      onClick: () => setInst && setInst(x.sym)
    })), '-', {
      head: 'Add from your watchlist'
    }, ...PP.instruments.filter(x => !x.watch).map(x => ({
      icon: '+',
      label: x.sym + ' · ' + x.name,
      onClick: () => setInst && setInst(x.sym)
    }))]
  }), wide ? tabRow : /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    "data-tour": "chart-tools-bar"
  }, /*#__PURE__*/React.createElement(VMenu, {
    label: wide ? "📍 Chart" : "📍",
    items: CHART_TOOLS(notify)
  })), /*#__PURE__*/React.createElement("span", {
    "data-tour": "guards"
  }, /*#__PURE__*/React.createElement(VMenu, {
    label: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 3
      }
    }, guards.map(g => /*#__PURE__*/React.createElement(VDot, {
      key: g.id,
      c: vstate[g.state],
      pulse: g.state === 'blind'
    }))), "Guards"),
    style: anyBad ? {
      borderColor: 'var(--red)'
    } : null,
    items: [{
      head: 'Protections · always named'
    }, ...guards.map(g => ({
      icon: /*#__PURE__*/React.createElement(VDot, {
        c: vstate[g.state]
      }),
      label: g.name,
      hint: g.state.toUpperCase(),
      keep: true,
      onClick: () => setGuard(g.id, g.state === 'armed' ? 'off' : g.state === 'off' ? 'blind' : 'armed')
    })), '-', {
      icon: '↻',
      label: 'Repair broker panel + re-check',
      onClick: () => {
        guards.forEach(g => setGuard(g.id, 'armed'));
        notify('Guards re-checked. All three can see the account.');
      }
    }]
  })), /*#__PURE__*/React.createElement("span", {
    "data-tour": "feed"
  }, /*#__PURE__*/React.createElement(VMenu, {
    label: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(VDot, {
      c: feed === 'ok' ? 'var(--green)' : feed === 'killed' ? 'var(--amber)' : 'var(--red)',
      pulse: feed === 'dead'
    }), "Feed"),
    items: [{
      head: 'Live feed self-test'
    }, ...PP.feedChecks.map(([n, s, d]) => ({
      icon: /*#__PURE__*/React.createElement(VDot, {
        c: feed === 'dead' && n === 'Chart bridge' ? 'var(--red)' : 'var(--green)'
      }),
      label: n,
      hint: feed === 'dead' && n === 'Chart bridge' ? 'DOWN' : d,
      keep: true
    })), {
      icon: '↻',
      label: 'Re-run checks',
      onClick: () => {
        setFeed('ok');
        notify('Live feed: 3 of 3 checks pass.');
      }
    }, '-', {
      head: 'TradingView'
    }, feed === 'killed' ? {
      icon: '↻',
      label: 'Reconnect TradingView',
      warn: true,
      onClick: () => setFeed('ok')
    } : {
      icon: '🛑',
      label: 'Kill TradingView',
      hint: 'closes the app',
      danger: true,
      onClick: () => setFeed('killed')
    }, {
      icon: '⚠',
      label: 'Simulate disconnect',
      onClick: () => setFeed('dead')
    }]
  })), /*#__PURE__*/React.createElement("button", {
    "data-tour": "account",
    onClick: onAccount,
    style: {
      ...v2.chip,
      flex: '0 1 auto',
      minWidth: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(VDot, {
    c: "var(--green)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, acct.name, wide ? ' · ' + acct.size : ''), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--amber)',
      fontWeight: 600
    }
  }, stage), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "\u21C4")), wide && /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 11,
      color: 'var(--text-dim)',
      flex: 'none',
      lineHeight: 1.25,
      textAlign: 'right'
    }
  }, clock, " IST", /*#__PURE__*/React.createElement("br", null), "NY LIVE"), wide ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    onClick: onFull,
    title: "Full-screen reading",
    "aria-label": "Full screen",
    style: {
      ...v2.chip,
      border: 'none',
      background: 'none',
      fontSize: 15,
      padding: '0 4px',
      color: full ? 'var(--accent)' : 'var(--text-dim)'
    }
  }, "\u26F6"), /*#__PURE__*/React.createElement("button", {
    "data-tour": "tour-btn",
    onClick: onTour,
    style: {
      ...v2.chip,
      height: 28,
      fontSize: 11.5
    }
  }, "? Tour"), /*#__PURE__*/React.createElement("button", {
    onClick: onFeedback,
    title: "Send feedback / report a bug",
    "aria-label": "Feedback",
    style: {
      ...v2.chip,
      border: 'none',
      background: 'none',
      fontSize: 14,
      padding: '0 4px'
    }
  }, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("button", {
    onClick: onSettings,
    "aria-label": "Settings",
    style: {
      ...v2.chip,
      border: 'none',
      background: 'none',
      fontSize: 16,
      padding: '0 6px'
    }
  }, "\u2699")) : /*#__PURE__*/React.createElement("span", {
    "data-tour": "tour-btn"
  }, /*#__PURE__*/React.createElement(VMenu, {
    label: "\u22EF",
    items: [{
      icon: '⛶',
      label: 'Full-screen reading',
      onClick: onFull
    }, {
      icon: '?',
      label: 'Guided tour',
      onClick: onTour
    }, {
      icon: '💬',
      label: 'Send feedback',
      onClick: onFeedback
    }, {
      icon: '⚙',
      label: 'Settings',
      onClick: onSettings
    }]
  }))), !wide && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      borderBottom: v2.line,
      background: 'var(--panel)',
      display: 'flex',
      alignItems: 'center'
    }
  }, tabRow, /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 11.5,
      color: 'var(--text-mid)',
      padding: '0 14px',
      whiteSpace: 'nowrap',
      flex: 'none'
    }
  }, inst, " ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, price.toFixed(2)), " \xB7 ", PP.instrument.tf, " \xB7 ", clock, " IST")));
}
function V2Alarms({
  feed,
  guards,
  onRepair
}) {
  const blind = guards.filter(g => g.state === 'blind');
  return /*#__PURE__*/React.createElement(React.Fragment, null, feed === 'dead' && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      flex: 'none',
      background: 'var(--red)',
      color: '#fff',
      fontWeight: 800,
      fontSize: 12.5,
      letterSpacing: '.06em',
      textAlign: 'center',
      padding: '7px',
      animation: 'rf-pulse 1.1s ease-in-out infinite'
    }
  }, "\u26A0 TRADINGVIEW DISCONNECTED \u2014 CHART DATA IS STALE \u2014 DO NOT OPEN NEW TRADES"), blind.length > 0 && /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      flex: 'none',
      background: 'var(--amber-dim),var(--surface)',
      borderBottom: '1px solid var(--amber)',
      color: 'var(--text)',
      fontSize: 12.5,
      padding: '7px 16px',
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--amber)'
    }
  }, "Live feed health:"), blind.map(g => g.name).join(', '), " ", blind.length > 1 ? 'are' : 'is', " BLIND \u2014 the broker positions table read empty.", /*#__PURE__*/React.createElement("button", {
    onClick: onRepair,
    style: {
      ...v2.link,
      marginLeft: 'auto'
    }
  }, "Repair now")));
}
function V2Toasts({
  items,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      right: 16,
      zIndex: 70,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 320
    }
  }, items.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    role: "status",
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderLeft: '3px solid ' + (t.tone === 'warn' ? 'var(--red)' : 'var(--accent)'),
      borderRadius: 'var(--radius-tile)',
      boxShadow: 'var(--shadow-3)',
      padding: '10px 12px',
      display: 'flex',
      gap: 10,
      fontSize: 12.5,
      lineHeight: 1.45,
      animation: 'rf-fly-in .15s ease-out'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, t.text), /*#__PURE__*/React.createElement("button", {
    onClick: () => onClose(t.id),
    "aria-label": "Dismiss",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, "\xD7"))));
}
function V2InTrade({
  t,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '9px 20px',
      borderBottom: v2.line,
      background: 'var(--accent-dim)',
      fontSize: 12.5,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      letterSpacing: '.06em',
      fontSize: 11
    }
  }, "IN TRADE"), /*#__PURE__*/React.createElement("span", {
    style: v2.mono
  }, t.side, " ", t.qty, " @ ", t.entry.toFixed(2), " \xB7 since ", t.since), /*#__PURE__*/React.createElement("span", null, "peak ", /*#__PURE__*/React.createElement("b", {
    style: {
      ...v2.mono,
      color: 'var(--green)'
    }
  }, "+", t.peakR, "R"), " \xB7 given back ", /*#__PURE__*/React.createElement("b", {
    style: {
      ...v2.mono,
      color: 'var(--amber)'
    }
  }, t.givebackR, "R")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, t.thesis), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      ...v2.link,
      marginLeft: 'auto'
    }
  }, "Hide"));
}
function V2Sheet({
  title,
  onClose,
  children,
  width = 520
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 80,
      background: 'color-mix(in srgb,var(--bg) 70%,transparent)',
      display: 'grid',
      placeItems: 'center'
    },
    onMouseDown: e => e.target === e.currentTarget && onClose()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      maxWidth: '92%',
      maxHeight: '86%',
      overflow: 'auto',
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      padding: '20px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 19,
      flex: 1
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\xD7")), children));
}
function V2Settings({
  onClose,
  skin,
  setSkin,
  mode,
  setMode
}) {
  const [pane, setPane] = React.useState('keys');
  const [st, setSt] = React.useState({});
  const [diag, setDiag] = React.useState('Last call 19:12 IST · 412 ms · ok. Rubric stability 8/8 last run.');
  const [chk, setChk] = React.useState({
    disableDS: false,
    journal: true,
    router: true,
    mute: false,
    tv: false
  });
  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    height: 34,
    background: 'var(--surface2)',
    border: v2.line,
    borderRadius: 'var(--radius-tile)',
    padding: '0 10px',
    color: 'var(--text)',
    fontFamily: 'var(--font-mono)',
    fontSize: 12.5
  };
  const F = ({
    label,
    hint,
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '200px minmax(0,1fr)',
      gap: '4px 20px',
      padding: '12px 0',
      borderBottom: v2.line,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      paddingTop: 8
    }
  }, label), /*#__PURE__*/React.createElement("div", null, children, hint && /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 5,
      lineHeight: 1.45
    }
  }, hint)));
  const Key = ({
    id,
    ph
  }) => {
    const [show, setShow] = React.useState(false);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: show ? 'text' : 'password',
      placeholder: ph,
      defaultValue: id === 'ds' ? 'sk-3f2a9c1e8b' : '',
      autoComplete: "off",
      style: inp
    }), /*#__PURE__*/React.createElement("button", {
      onClick: () => setShow(!show),
      style: {
        ...v2.chip,
        height: 34
      }
    }, show ? 'Hide' : 'Show'));
  };
  const Check = ({
    k,
    label,
    note
  }) => /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 13,
      cursor: 'pointer',
      padding: '2px 0'
    }
  }, /*#__PURE__*/React.createElement(VToggle, {
    on: chk[k],
    onChange: v => setChk({
      ...chk,
      [k]: v
    }),
    label: label
  }), /*#__PURE__*/React.createElement("span", null, label, " ", note && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "\u2014 ", note)));
  const Sel = ({
    opts
  }) => /*#__PURE__*/React.createElement("select", {
    style: {
      ...inp,
      fontFamily: 'inherit'
    }
  }, opts.map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)));
  const Num = ({
    ph
  }) => /*#__PURE__*/React.createElement("input", {
    type: "number",
    placeholder: ph,
    style: inp
  });
  const Stage = ({
    name,
    v
  }) => /*#__PURE__*/React.createElement(F, {
    label: name
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: 10
    }
  }, [['Stop ($)', v[0]], ['Target ($)', v[1]], ['Break-even at ($)', v[2]], ['Trail distance ($)', v[3]]].map(([l, p]) => /*#__PURE__*/React.createElement("label", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginBottom: 4
    }
  }, l), /*#__PURE__*/React.createElement(Num, {
    ph: p
  })))));
  const panes = [['keys', 'Keys', 'AI keys, models, voice'], ['trading', 'Trading', 'Auto-protection per stage'], ['integrations', 'Integrations', 'Telegram, broker live feed'], ['diagnostics', 'Diagnostics', 'Tests and measurements'], ['appearance', 'Appearance', 'Skin and mode']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 80,
      background: 'color-mix(in srgb,var(--bg) 70%,transparent)',
      display: 'grid',
      placeItems: 'center'
    },
    onMouseDown: e => e.target === e.currentTarget && onClose()
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-label": "Settings",
    style: {
      width: 'min(1040px,94vw)',
      height: 'min(720px,90vh)',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      padding: '18px 24px',
      borderBottom: v2.line
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 20
    }
  }, "Settings"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      letterSpacing: '.06em'
    }
  }, "v5 \xB7 control room"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 20,
      cursor: 'pointer'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      width: 220,
      flex: 'none',
      borderRight: v2.line,
      padding: '12px 10px',
      background: 'var(--panel)',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, panes.map(([id, l, h]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => setPane(id),
    style: {
      textAlign: 'left',
      padding: '10px 12px',
      borderRadius: 'var(--radius-tile)',
      border: 'none',
      background: pane === id ? 'var(--surface)' : 'transparent',
      boxShadow: pane === id ? '0 0 0 1px var(--border)' : 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: pane === id ? 600 : 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 11
    }
  }, h)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '6px 28px 24px'
    }
  }, pane === 'keys' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(F, {
    label: "DeepSeek API key",
    hint: "Every agent \u2014 chat, voice, Scalper, Debate, Judge."
  }, /*#__PURE__*/React.createElement(Key, {
    id: "ds",
    ph: "sk-\u2026"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Disable DeepSeek"
  }, /*#__PURE__*/React.createElement(Check, {
    k: "disableDS",
    label: "Disable DeepSeek",
    note: "falls back to Gemini, key kept"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Gemini API key",
    hint: "Backup only. If it answers, the reply is flagged in the chat."
  }, /*#__PURE__*/React.createElement(Key, {
    id: "gm",
    ph: "AIza\u2026"
  })), /*#__PURE__*/React.createElement(F, {
    label: "TypeSafe API key",
    hint: "Classifies journal notes and ranks setups. Never decides size or stops."
  }, /*#__PURE__*/React.createElement(Key, {
    id: "ts",
    ph: "apikey_\u2026"
  })), /*#__PURE__*/React.createElement(F, {
    label: "OpenRouter API key",
    hint: "Only used when the backend is OpenRouter."
  }, /*#__PURE__*/React.createElement(Key, {
    id: "or",
    ph: "sk-or-v1-\u2026"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Backend"
  }, /*#__PURE__*/React.createElement(Sel, {
    opts: ['TypeSafe direct — api.typesafe.ai', 'OpenRouter — fallback']
  })), /*#__PURE__*/React.createElement(F, {
    label: "Model",
    hint: "Blank uses the backend default. The id is host-specific."
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "jev-latest",
    style: inp
  })), /*#__PURE__*/React.createElement(F, {
    label: "TypeSafe uses"
  }, /*#__PURE__*/React.createElement(Check, {
    k: "journal",
    label: "Classify journal notes",
    note: "one call per saved note"
  }), /*#__PURE__*/React.createElement(Check, {
    k: "router",
    label: "Rank armed setups",
    note: "shadow, one call per setup"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Debate escalation"
  }, /*#__PURE__*/React.createElement(Sel, {
    opts: ['Observe — record, suppress nothing', 'Gate — skip debates outside the band', 'Off — untouched']
  })), /*#__PURE__*/React.createElement(F, {
    label: "Speaking voice"
  }, /*#__PURE__*/React.createElement(Sel, {
    opts: ['Neerja — Indian English', 'Prabhat — Indian English', 'Jenny — US', 'Guy — US', 'Browser — offline']
  }))), pane === 'trading' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 0',
      borderBottom: v2.line
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Auto-protection \u2014 one roof, per stage"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 4,
      lineHeight: 1.5,
      maxWidth: '70ch'
    }
  }, "Every per-trade number, one place. The app flattens a position at the stop and target, and once in profit it ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, "trails the stop"), " (break-even first, then behind the peak) so a winner is banked instead of closed early. Blank = keep the current value; ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, "0 in both trail boxes = no trailing"), ".")), /*#__PURE__*/React.createElement(Stage, {
    name: "Evaluation",
    v: ['201', '600', '150', '150']
  }), /*#__PURE__*/React.createElement(Stage, {
    name: "Funded",
    v: ['200', '300', '100', '100']
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      padding: '14px 0',
      lineHeight: 1.5
    }
  }, "Account numbers \u2014 balance, floor, buffer, day stop, target and cushion \u2014 are ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, "not"), " set here. They come from the account\u2019s own terms and show live in the left panel\u2019s Account row.")), pane === 'integrations' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      paddingTop: 14
    }
  }, "Telegram"), /*#__PURE__*/React.createElement(F, {
    label: "Bot token"
  }, /*#__PURE__*/React.createElement(Key, {
    id: "tg",
    ph: "from @BotFather"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Chat ID"
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "auto-fills on first message",
    style: inp
  })), /*#__PURE__*/React.createElement(F, {
    label: "Phone notifications",
    hint: "Mute works both ways: this switch and the bot\u2019s /mute \xB7 /unmute flip the same setting."
  }, /*#__PURE__*/React.createElement(Check, {
    k: "mute",
    label: "Mute phone notifications",
    note: "tick when you\u2019re at the charts"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      paddingTop: 18
    }
  }, "Broker live feed (Tradovate)"), /*#__PURE__*/React.createElement(F, {
    label: "Live feed"
  }, /*#__PURE__*/React.createElement(Check, {
    k: "tv",
    label: "Enable live feed",
    note: "only if your firm permits API access"
  })), /*#__PURE__*/React.createElement(F, {
    label: "Environment"
  }, /*#__PURE__*/React.createElement(Sel, {
    opts: ['demo', 'live']
  })), /*#__PURE__*/React.createElement(F, {
    label: "Username"
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "your Tradovate login",
    style: inp
  })), /*#__PURE__*/React.createElement(F, {
    label: "Password"
  }, /*#__PURE__*/React.createElement(Key, {
    id: "pw",
    ph: ""
  })), /*#__PURE__*/React.createElement(F, {
    label: "App ID"
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Trading Co-Pilot",
    style: inp
  })), /*#__PURE__*/React.createElement(F, {
    label: "API key (CID) / secret"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "cid",
    style: inp
  }), /*#__PURE__*/React.createElement("input", {
    type: "password",
    placeholder: "secret",
    style: inp
  }))), /*#__PURE__*/React.createElement(F, {
    label: "Connection",
    hint: st.tv || 'Not tested. Confirm your firm allows API access before enabling.'
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setSt({
      ...st,
      tv: 'Connected to demo · account list read · 0 positions.'
    }),
    style: {
      ...v2.chip,
      height: 34
    }
  }, "Test connection"))), pane === 'diagnostics' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(F, {
    label: "TypeSafe",
    hint: diag
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, [['Send one test call', 'One real call · 388 ms · ok.'], ['Check rubric stability', '8 runs · answers held still 8/8 (~$0.0004).'], ['Replay stored answers', 'Re-scored 214 stored answers. Calls nothing.'], ['Refresh', 'Status refreshed 19:42 IST.']].map(([l, r]) => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => setDiag(r),
    style: {
      ...v2.chip,
      height: 34
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      padding: '14px 0'
    }
  }, "These run tests and measurements. They change nothing; they are tools, not settings.")), pane === 'appearance' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(F, {
    label: "Skin",
    hint: "Original = the G5 app themes (Paper / Indigo)."
  }, /*#__PURE__*/React.createElement(VSeg, {
    options: SKINS,
    value: skin,
    onChange: setSkin
  })), /*#__PURE__*/React.createElement(F, {
    label: "Mode"
  }, /*#__PURE__*/React.createElement(VSeg, {
    options: ['light', 'dark'],
    value: mode,
    onChange: setMode
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      padding: '14px 24px',
      borderTop: v2.line,
      background: 'var(--panel)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      ...v2.chip,
      height: 36
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      ...v2.chip,
      height: 36,
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      border: 'none',
      fontWeight: 600,
      padding: '0 18px'
    }
  }, "Save"))));
}
function V2Recap({
  onClose,
  today
}) {
  return /*#__PURE__*/React.createElement(V2Sheet, {
    title: "Day recap \xB7 24/10/2026",
    onClose: onClose,
    width: 560
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: 20,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: today.pnl,
    peak: today.peak,
    trough: today.trough,
    height: 120
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, "Today\u2019s one fix"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      lineHeight: 1.35,
      margin: '4px 0 10px'
    }
  }, "Take the first target at 1R."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)',
      lineHeight: 1.55
    }
  }, "Body day: inside size, no chase, gave back ", fmt(Math.max(0, today.peak - today.pnl)), " of ", fmt(today.peak), ". ", today.n, " trades, net ", /*#__PURE__*/React.createElement("b", {
    style: {
      ...v2.mono,
      color: pc(today.pnl)
    }
  }, fmtS(today.pnl)), "."))));
}
function V2Jessi({
  msgs,
  onSend,
  modes,
  setModes,
  onLogTrade
}) {
  const [open, setOpen] = React.useState(innerHeight >= 700);
  const [focus, setFocus] = React.useState(false);
  const [v, setV] = React.useState('');
  const [log, setLog] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = 1e6;
  }, [msgs, open]);
  const last = [...msgs].reverse().find(m => m.role !== 'user');
  const send = t => {
    const x = (t ?? v).trim();
    if (!x) return;
    onSend(x);
    setV('');
    setOpen(true);
  };
  const mb = (k, l, ic, on) => /*#__PURE__*/React.createElement("button", {
    key: k,
    title: l,
    onClick: () => setModes({
      ...modes,
      [k]: !modes[k]
    }),
    style: {
      fontFamily: 'inherit',
      fontSize: 11.5,
      padding: '3px 9px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid ' + (on ? 'var(--accent)' : 'var(--border)'),
      background: on ? 'var(--accent-dim)' : 'transparent',
      color: on ? 'var(--text)' : 'var(--text-dim)',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, ic, " ", l);
  const tiny = {
    width: 64,
    background: 'var(--surface2)',
    border: v2.line,
    borderRadius: 'var(--radius-tile)',
    padding: '4px 7px',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 11.5
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      borderTop: v2.line,
      background: 'var(--panel)'
    }
  }, open && /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      maxHeight: 'min(240px,22vh)',
      overflow: 'auto',
      padding: '14px 24px 4px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, msgs.slice(-3).map((m, i) => /*#__PURE__*/React.createElement(JessiMsg, {
    key: msgs.length + i,
    m: m,
    onSend: send
  }))), /*#__PURE__*/React.createElement("div", {
    "data-tour": "jessi",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 16px 4px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      color: 'var(--text)',
      fontFamily: 'inherit',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(VDot, {
    c: JT[last.type || 'coach']
  }), /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, "Jessi"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)',
      fontSize: 11
    }
  }, open ? '▾' : '▸')), mb('debate', 'Debate', '⚖', modes.debate), mb('scalper', 'Scalper', '⚡', modes.scalper), /*#__PURE__*/React.createElement("button", {
    title: "Refresh price + read",
    style: {
      ...v2.link,
      textDecoration: 'none'
    },
    onClick: () => onSend('Refresh')
  }, "\u21BB"), !open && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-mid)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      minWidth: 0,
      flex: '1 1 200px'
    }
  }, last.text)), focus && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: '4px 16px',
      flexWrap: 'wrap'
    }
  }, ['pre-session', 'analyze', '4H bias', '1H engulf', 'set alert', 'log trade'].map(h => /*#__PURE__*/React.createElement("button", {
    key: h,
    onMouseDown: e => {
      e.preventDefault();
      send(h);
    },
    style: {
      fontFamily: 'inherit',
      fontSize: 11.5,
      padding: '3px 10px',
      borderRadius: 'var(--radius-chip)',
      border: v2.line,
      background: 'transparent',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, h))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 16px 10px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    "data-tour": "hud",
    onClick: () => setLog(!log),
    title: "Guardrail HUD \u2014 click for breakdown",
    style: {
      ...v2.mono,
      fontSize: 11,
      color: 'var(--green)',
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '38%',
      flex: '0 1 auto'
    }
  }, "\u25CF ", PP.hud), log && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "size",
    style: tiny
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "P&L $",
    style: tiny
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onLogTrade();
      setLog(false);
    },
    style: {
      ...v2.chip,
      height: 26,
      fontSize: 11.5
    }
  }, "Log trade")), /*#__PURE__*/React.createElement("input", {
    value: v,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    onChange: e => setV(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "Ask Jessi\u2026",
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13,
      height: 30
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-bubble)',
      padding: '3px 3px 3px 14px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setModes({
      ...modes,
      voice: !modes.voice
    }),
    "aria-label": "Voice",
    title: "Voice in / voice out",
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: modes.voice ? 'var(--accent-dim)' : 'transparent',
      color: modes.voice ? 'var(--accent)' : 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, "\uD83C\uDF99"), /*#__PURE__*/React.createElement("button", {
    onClick: () => send(),
    "aria-label": "Send",
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      cursor: 'pointer'
    }
  }, "\u2191"))));
}
function V2Feedback({
  onClose,
  notify
}) {
  const [kind, setKind] = React.useState('idea');
  const [sent, setSent] = React.useState(false);
  const [txt, setTxt] = React.useState('');
  const kinds = [['idea', '💡 Idea'], ['bug', '🐞 Bug'], ['love', '❤️ Love it'], ['confused', '😕 Confusing']];
  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: 'var(--surface2)',
    border: v2.line,
    borderRadius: 'var(--radius-tile)',
    padding: '10px 12px',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 13
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 16,
      bottom: 76,
      zIndex: 85,
      width: 320,
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      padding: 16,
      animation: 'rf-fly-in .14s ease-out'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 16,
      flex: 1
    }
  }, sent ? 'Thank you 🙏' : 'Send feedback'), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--text-dim)',
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\xD7")), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)',
      lineHeight: 1.55
    }
  }, "Logged for the beta. We read every note and work through the bugs. \uD83D\uDEE0\uFE0F") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginBottom: 6
    }
  }, "Beta \xB7 help us make it better"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, kinds.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setKind(k),
    style: {
      fontFamily: 'inherit',
      fontSize: 12,
      padding: '5px 10px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid ' + (kind === k ? 'var(--accent)' : 'var(--border)'),
      background: kind === k ? 'var(--accent-dim)' : 'transparent',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, l))), /*#__PURE__*/React.createElement("textarea", {
    value: txt,
    onChange: e => setTxt(e.target.value),
    rows: "4",
    placeholder: kind === 'bug' ? 'What happened? What did you expect?' : 'Tell us what you think…',
    style: {
      ...inp,
      resize: 'vertical'
    }
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 11.5,
      color: 'var(--text-dim)',
      margin: '8px 0'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    defaultChecked: true,
    style: {
      accentColor: 'var(--accent)'
    }
  }), "Attach a screenshot of this screen"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSent(true);
      notify && notify('Feedback sent — thank you! 🙏');
    },
    style: {
      width: '100%',
      height: 38,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      fontFamily: 'inherit',
      fontWeight: 600,
      fontSize: 13,
      cursor: 'pointer'
    }
  }, "Send to the team")));
}
Object.assign(window, {
  v2,
  vstate,
  VDot,
  Fold,
  VToggle,
  VSeg,
  VMenu,
  V2TopBar,
  V2Alarms,
  V2Toasts,
  V2InTrade,
  V2Sheet,
  V2Settings,
  V2Recap,
  V2Jessi,
  V2Feedback
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// v2 tabs: Overview · Today · Checklist · Review · Rules · Accounts. Every section folds; all start collapsed.
const vin = {
  width: '100%',
  boxSizing: 'border-box',
  background: 'var(--surface2)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-tile)',
  padding: '7px 9px',
  color: 'var(--text)',
  fontFamily: 'inherit',
  fontSize: 12.5
};
const vlbl = {
  fontSize: 10.5,
  fontWeight: 700,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: 'var(--text-dim)',
  marginBottom: 4
};
function VChips({
  opts,
  val,
  set
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      flexWrap: 'wrap'
    }
  }, opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    onClick: () => set(o),
    style: {
      fontFamily: 'inherit',
      fontSize: 12,
      padding: '4px 11px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid ' + (val === o ? 'var(--accent)' : 'var(--border)'),
      background: val === o ? 'var(--accent-dim)' : 'transparent',
      color: val === o ? 'var(--text)' : 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, o)));
}
function CHART_TOOLS(notify) {
  return [{
    head: 'Chart tools'
  }, {
    icon: '📍',
    label: 'Mark London levels',
    hint: 'PWH/L · PDH/L · Asia',
    onClick: () => notify('London levels drawn on the chart.')
  }, {
    icon: '📍',
    label: 'Mark NY levels',
    hint: 'Week + month H/L',
    onClick: () => notify('NY levels drawn on the chart.')
  }, {
    icon: '📍',
    label: 'Mark news on chart',
    onClick: () => notify('Today’s red-folder times drawn.')
  }, {
    icon: '📍',
    label: 'Mark last exit',
    onClick: () => notify('Last exit 20419.00 drawn as a ray.')
  }, '-', {
    icon: '🔔',
    label: 'Alerts on London levels',
    onClick: () => notify('6 alerts created on London levels.')
  }, {
    icon: '🔔',
    label: 'Alerts on NY levels',
    onClick: () => notify('4 alerts created on NY levels.')
  }, '-', {
    icon: '◱',
    label: 'Run Power of 3 (AMD)',
    onClick: () => notify('PO3: Manipulation phase on 15M.')
  }, {
    icon: '☰',
    label: 'Scan watchlist',
    onClick: () => notify('Watchlist scanned: 2 of 8 at a zone.')
  }];
}

/* Overview — every tab's summary on one screen */
function OverviewTab({
  go,
  today,
  state
}) {
  const r = recovery(),
    g = PP.gate,
    days = PP.days.slice(-5),
    net = PP.days.reduce((a, d) => a + d.pnl, 0);
  const tile = (id, title, children, span) => /*#__PURE__*/React.createElement("button", {
    "data-tour": 'ov-' + id,
    onClick: () => go(id),
    style: {
      gridColumn: span,
      textAlign: 'left',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      padding: '18px 20px',
      cursor: 'pointer',
      color: 'var(--text)',
      fontFamily: 'inherit',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minHeight: 0,
      transition: 'border-color .15s'
    },
    onMouseEnter: e => e.currentTarget.style.borderColor = 'var(--border2)',
    onMouseLeave: e => e.currentTarget.style.borderColor = 'var(--border)'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 15,
      flex: 1
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "\u2192")), children);
  const kv = (k, v, c) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12.5,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      color: c || 'var(--text)',
      whiteSpace: 'nowrap'
    }
  }, v));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      gap: 14,
      padding: '20px 0'
    }
  }, tile('today', 'Today', /*#__PURE__*/React.createElement(React.Fragment, null, kv('Session', 'NY open · 19:00–21:00'), kv('Trades', today.n + ' of 3 · ' + fmtS(today.pnl), pc(today.pnl)), kv('Ticket', PP.ticket.side + ' ' + PP.ticket.qty + ' @ ' + PP.ticket.entry), kv('Monitors on', PP.monitors.filter(m => m[1] === 'on').length + ' of ' + PP.monitors.length), kv('Next news', '19:30 CB Confidence', 'var(--red)'))), tile('checklist', 'Checklist', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 28,
      fontWeight: 600
    }
  }, "7/12"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--amber)',
      fontWeight: 700
    }
  }, "PENDING")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3
    }
  }, Array.from({
    length: 12
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 5,
      borderRadius: 3,
      background: i < 7 ? 'var(--green)' : 'var(--surface3)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "Next: HTF alignment \xB7 loop focus: one direction today"))), tile('review', 'Review', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8
    }
  }, days.map(d => /*#__PURE__*/React.createElement(Maru, {
    key: d.d,
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 54,
    eyes: false
  }))), kv('October net', fmtS(net), pc(net)), kv('This week', PP.week.kpis[0][1], 'var(--green)'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "3 Wick days in 18, all after a second loss."))), tile('rules', 'Rules', /*#__PURE__*/React.createElement(React.Fragment, null, kv('Size cap', '4 per entry'), kv('Trades / day', '3'), kv('Armed lessons', PP.mind.filter(m => m[0] === 'Armed').length), kv('Roadmap', 'Stage 1 · day 23/30'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "Last change 22/9/2026: session windows (DST)."))), tile('accounts', 'Accounts', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      fontSize: 30,
      lineHeight: 1
    }
  }, r.pct, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, "recovery")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      background: 'var(--surface3)',
      borderRadius: 3,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: r.pct + '%',
      height: '100%',
      background: 'var(--accent)'
    }
  })), kv('Family', PP.family.elders.length + ' elders · Maru · ' + PP.family.children.length + ' child'), kv('Next account', g.bodyStreak + '/' + g.need + ' Body sessions')), '1 / -1'));
}

/* Today — brief, in-trade, setup, ticket, playbooks, monitors, chart tools, trades */
function Today2({
  state,
  notify,
  today
}) {
  const T = PP.ticket;
  const [pb, setPb] = React.useState(PP.playbooks);
  const [mon, setMon] = React.useState(PP.monitors);
  const [open, setOpen] = React.useState(null);
  if (state === 'empty') return /*#__PURE__*/React.createElement(EmptyState, {
    title: "Your first session starts here",
    body: "Run the checklist, mark your zones, then trade. Maru draws himself from what happens."
  });
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "today"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '18px 0 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 19
    }
  }, "Friday 24/10/2026"), /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, "NY session open \xB7 19:00\u201321:00 IST \xB7 Stage 1, day 23 of 30")), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Full analysis requested — Jessi is reading 4H/1H/15M.'),
    style: v2.chip
  }, "\u25CE Full analysis"), /*#__PURE__*/React.createElement("span", {
    "data-tour": "chart-tools-today"
  }, /*#__PURE__*/React.createElement(VMenu, {
    label: "\uD83D\uDCCD Chart tools",
    items: CHART_TOOLS(notify)
  }))), /*#__PURE__*/React.createElement(Fold, {
    title: "Brief",
    sub: "Overnight range, gaps, cross-market, event risk"
  }, Object.entries(PP.brief).map(([k, v]) => /*#__PURE__*/React.createElement(VKV, {
    key: k,
    k: k[0].toUpperCase() + k.slice(1),
    v: v
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 6
    }
  }, "Describes the tape only \u2014 no direction, no setup.")), /*#__PURE__*/React.createElement(Fold, {
    title: "Setup",
    sub: "Bias \xB7 key level \xB7 framework \xB7 last signal"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 16,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Bias",
    value: "Conflicted",
    size: 16
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Key level",
    value: "21,340.00",
    size: 16
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Last engulf",
    value: "15M bearish 19:15",
    size: 14
  })), PP.framework.map(([l, d], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      fontSize: 13,
      padding: '4px 0',
      color: d ? 'var(--text-dim)' : 'var(--text)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: d ? 'var(--green)' : 'var(--text-dim)'
    }
  }, d ? '✓' : '○'), i + 1, ". ", l))), /*#__PURE__*/React.createElement(Fold, {
    title: "Trade ticket",
    sub: T.side + ' ' + T.qty + ' · ' + T.playbook,
    aside: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--amber)',
        fontWeight: 700
      }
    }, "AWAITING CONFIRM")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Entry",
    value: T.entry.toFixed(2),
    size: 15
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Stop",
    value: T.stop.toFixed(2),
    color: "var(--red)",
    size: 15
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Target",
    value: T.target.toFixed(2),
    color: "var(--green)",
    size: 15
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Risk / reward",
    value: '$' + T.risk + ' / $' + T.reward,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Ticket confirmed: 2 MNQ long placed with stop and target.'),
    style: {
      ...v2.chip,
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      border: 'none',
      height: 34,
      fontWeight: 600
    }
  }, "Confirm to place"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Ticket dismissed.'),
    style: {
      ...v2.chip,
      height: 34
    }
  }, "Dismiss")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 8
    }
  }, "Nothing is sent without your click. Only available in ASSIST.")), /*#__PURE__*/React.createElement(Fold, {
    title: "Playbooks",
    sub: pb.filter(p => p[2]).length + ' live · ' + pb.filter(p => p[3]).length + ' shadow'
  }, pb.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: p[0],
    style: {
      display: 'grid',
      gridTemplateColumns: '24px 1fr auto auto',
      gap: 12,
      alignItems: 'center',
      padding: '6px 0',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("b", null, p[0]), /*#__PURE__*/React.createElement("span", null, p[1]), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      ...v2.k
    }
  }, "live", /*#__PURE__*/React.createElement(VToggle, {
    on: p[2],
    onChange: v => setPb(pb.map((x, j) => j === i ? [x[0], x[1], v, x[3]] : x)),
    label: 'Live ' + p[0]
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      ...v2.k
    }
  }, "shadow", /*#__PURE__*/React.createElement(VToggle, {
    on: p[3],
    onChange: v => setPb(pb.map((x, j) => j === i ? [x[0], x[1], x[2], v] : x)),
    label: 'Shadow ' + p[0]
  }))))), /*#__PURE__*/React.createElement(Fold, {
    title: "Monitors",
    sub: mon.filter(m => m[1] === 'on').length + ' on · engulf, FVG, SFP, Power of 3'
  }, mon.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m[0],
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto auto auto',
      gap: 14,
      alignItems: 'center',
      padding: '6px 0',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", null, m[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 12,
      color: 'var(--text-mid)'
    }
  }, m[2]), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify(m[0] + ': checked now — no new signal.'),
    style: {
      ...v2.link,
      fontSize: 12
    }
  }, "\u21BB Check now"), /*#__PURE__*/React.createElement(VToggle, {
    on: m[1] === 'on',
    onChange: v => setMon(mon.map((x, j) => j === i ? [x[0], v ? 'on' : 'off', x[2]] : x)),
    label: m[0]
  })))), /*#__PURE__*/React.createElement(Fold, {
    title: "Trades",
    sub: PP.trades.length + ' today · tap one for “if held”'
  }, PP.trades.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: i ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? null : i),
    style: {
      display: 'grid',
      gridTemplateColumns: '60px 1fr auto 14px',
      gap: 12,
      width: '100%',
      padding: '9px 0',
      background: 'none',
      border: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 13,
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      color: 'var(--text-dim)'
    }
  }, t.t), /*#__PURE__*/React.createElement("span", null, t.side, " ", t.qty, " ", t.sym), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      color: pc(t.pnl)
    }
  }, fmtS(t.pnl)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-dim)'
    }
  }, open === i ? '▾' : '›')), open === i && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 12,
      padding: '0 0 12px 72px'
    }
  }, [['+5 min', 'h5'], ['+2 h', 'h2'], ['To EOD', 'eod']].map(([l, k]) => /*#__PURE__*/React.createElement(Figure, {
    key: k,
    label: 'If held ' + l,
    value: fmtS(t[k]),
    color: pc(t[k]),
    size: 14
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Broker export compared: 0 differences.'),
    style: v2.link
  }, "\u25A4 Reconcile with broker export"))));
}

/* Checklist — all 12 sections, collapsible */
function Checklist2({
  notify
}) {
  const [d, setD] = React.useState({
    loop: true,
    screen: true,
    body: true,
    session: true,
    plan: true,
    playbook: true,
    framework: true,
    htf: false,
    liq: false,
    entry: false,
    risk: false,
    weekly: false
  });
  const [b, setB] = React.useState({
    gym: 'High',
    sleep: 'OK',
    nap: 'Yes',
    stress: '2 min breathing',
    sess: 'New York'
  });
  const n = Object.values(d).filter(Boolean).length;
  const mk = k => ({
    done: d[k],
    aside: /*#__PURE__*/React.createElement("span", {
      onClick: e => {
        e.stopPropagation();
        setD({
          ...d,
          [k]: !d[k]
        });
      },
      style: {
        ...v2.link,
        fontSize: 11.5
      }
    }, d[k] ? 'undo' : 'mark done')
  });
  const sel = opts => /*#__PURE__*/React.createElement("select", {
    style: vin
  }, opts.map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)));
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "checklist"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '18px 0 10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      fontSize: 22,
      fontWeight: 600
    }
  }, n, "/12"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: '.06em',
      padding: '2px 8px',
      borderRadius: 5,
      border: '1px solid ' + (n === 12 ? 'var(--green)' : 'var(--amber)'),
      color: n === 12 ? 'var(--green)' : 'var(--amber)'
    }
  }, n === 12 ? 'GO' : 'NO-GO'), /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, "\uD83D\uDD25 streak 2"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setD(Object.fromEntries(Object.keys(d).map(k => [k, true])));
      notify('Pre-trade done. Analysis, Journal and Insights unlocked.');
    },
    style: {
      ...v2.chip,
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      border: 'none',
      fontWeight: 600
    }
  }, "\u2713 Pre-trade done"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Checklist skipped today — logged.'),
    style: v2.chip
  }, "Skip today")), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Loop focus"
  }, mk('loop'), {
    sub: "from yesterday\u2019s checker"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55
    }
  }, "ONE direction today. Pick the bias, trade it, and if you are wrong \u2014 you are done, not flipped. ", /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, "streak 0/5"))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Weekend screen time"
  }, mk('screen')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "hours",
    style: {
      ...vin,
      width: 120
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, "hours this week \xB7 not part of the gate"))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Body check"
  }, mk('body')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, [['Gym today', 'gym', ['High', 'Low', 'Rest']], ['Sleep', 'sleep', ['Good', 'OK', 'Poor']], ['Nap before NY', 'nap', ['Yes', 'No']], ['Stress routine', 'stress', ['Recording on', '2 min breathing', 'Phone away']]].map(([l, k, o]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, l), /*#__PURE__*/React.createElement(VChips, {
    opts: o,
    val: b[k],
    set: v => setB({
      ...b,
      [k]: v
    })
  }))))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Trading session"
  }, mk('session')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(VChips, {
    opts: ['London 13:30–15:00', 'New York', 'None'],
    val: b.sess,
    set: v => setB({
      ...b,
      sess: v
    })
  }), /*#__PURE__*/React.createElement("button", {
    style: v2.link
  }, "Auto"))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Today\u2019s plan"
  }, mk('plan')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, [['Daily bias', ['Conflicted — wait', 'Long', 'Short']], ['Max trades', ['3', '2', '5']], ['4H bias', ['Conflicted', 'Bull', 'Bear']], ['1H bias', ['Conflicted', 'Bull', 'Bear']]].map(([l, o]) => /*#__PURE__*/React.createElement("label", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, l), sel(o))), ['Key levels', 'First news event', 'Session focus'].map(l => /*#__PURE__*/React.createElement("label", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: vlbl
  }, l), /*#__PURE__*/React.createElement("input", {
    style: vin,
    placeholder: l === 'Key levels' ? 'PDH 21450, PDL 21210' : ''
  }))))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Playbook"
  }, mk('playbook')), /*#__PURE__*/React.createElement(VChips, {
    opts: ['A · 15M engulf', 'B · London sweep', 'C · ADX breakout'],
    val: "A \xB7 15M engulf",
    set: () => {}
  })), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "5-step framework"
  }, mk('framework')), PP.framework.map(([l], i) => /*#__PURE__*/React.createElement("label", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      fontSize: 13,
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    defaultChecked: i < 3,
    style: {
      accentColor: 'var(--accent)'
    }
  }), l))), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "HTF alignment"
  }, mk('htf')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)'
    }
  }, "4H and 1H must agree before a 15M entry. Today: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, "they don\u2019t"), ".")), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Liquidity & structure"
  }, mk('liq')), /*#__PURE__*/React.createElement("textarea", {
    rows: "2",
    placeholder: "Which side was taken? Where is the next pool?",
    style: vin
  })), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "5M entry"
  }, mk('entry')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)'
    }
  }, "Wait for a 5M close back inside the zone. No market orders on the first touch.")), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Risk gate"
  }, mk('risk')), /*#__PURE__*/React.createElement(VKV, {
    k: "Risk per trade",
    v: "$64 (2 \xD7 8 pt)"
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Stops left today",
    v: "2"
  }), /*#__PURE__*/React.createElement(VKV, {
    k: "Inside size cap",
    v: "yes",
    c: "var(--green)"
  })), /*#__PURE__*/React.createElement(Fold, _extends({
    title: "Weekly trend"
  }, mk('weekly')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)'
    }
  }, "Checklist completed 4 of 5 days this week.")));
}

/* Review — Month / Week, forensics, journal */
function Review2({
  state,
  notify
}) {
  const [view, setView] = React.useState('month');
  const [mv, setMv] = React.useState('calendar');
  const [jo, setJo] = React.useState(-1);
  const [ff, setFf] = React.useState('all');
  if (state === 'empty') return /*#__PURE__*/React.createElement(EmptyState, {
    title: "Nothing to review yet",
    body: "Your calendar, Marus and patterns appear after the first logged session."
  });
  const days = PP.days,
    W = PP.week,
    F = PP.forensics;
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "review"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '18px 0 10px'
    }
  }, /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'month',
      label: 'Month'
    }, {
      value: 'week',
      label: 'Week'
    }],
    value: view,
    onChange: setView
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: v2.k
  }, view === 'month' ? 'October 2026 · ' + days.length + ' sessions' : W.key + ' · ' + W.range)), view === 'month' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Fold, {
    title: "Stats",
    sub: "Net \xB7 win rate \xB7 profit factor \xB7 green days"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 14
    }
  }, [['Net P&L', '+$1,265', 'var(--green)'], ['Win rate', '61%'], ['Profit factor', '2.07'], ['Avg W / L', '$166 / $97'], ['Expectancy', '+$70'], ['Green days', '11 / 18']].map(([k, v, c]) => /*#__PURE__*/React.createElement(Figure, {
    key: k,
    label: k,
    value: v,
    color: c,
    size: 17
  })))), /*#__PURE__*/React.createElement(Fold, {
    title: "Calendar \xB7 Marus \xB7 Equity",
    aside: /*#__PURE__*/React.createElement("span", {
      onClick: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement(VSeg, {
      options: ['calendar', 'marus', 'equity'],
      value: mv,
      onChange: setMv,
      size: 11
    }))
  }, mv === 'calendar' ? /*#__PURE__*/React.createElement(Calendar, {
    days: days
  }) : mv === 'marus' ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      overflowX: 'auto'
    }
  }, days.map(d => /*#__PURE__*/React.createElement(Maru, {
    key: d.d,
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 78,
    eyes: false
  }))) : /*#__PURE__*/React.createElement(Equity, {
    days: days
  })), /*#__PURE__*/React.createElement(Fold, {
    title: "Discipline radar"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Radar, {
    vals: {
      Rules: 82,
      Risk: 74,
      Edge: 58,
      Process: 79,
      Consistency: 66
    }
  }))), /*#__PURE__*/React.createElement(Fold, {
    title: "Insights & patterns",
    sub: "3 Wick days in 18, all after a second loss"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      marginBottom: 14
    }
  }, [...days].reverse().slice(0, 3).map(d => /*#__PURE__*/React.createElement("div", {
    key: d.d,
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 90px 70px 1fr',
      gap: 12,
      alignItems: 'center',
      padding: '8px 10px',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-tile)',
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 30,
    eyes: false
  }), /*#__PURE__*/React.createElement("span", null, d.dow, " ", d.d), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.mono,
      color: pc(d.pnl)
    }
  }, fmtS(d.pnl)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, d.revenge ? 'Re-entered after a stop — the pattern to break.' : d.giveback > d.pnl ? 'Gave back more than kept. Take 1R first.' : 'Clean: inside size, no chase.')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 14
    }
  }, MARU_FORMS.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, _extends({}, f.day, {
    height: 56
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: 13
    }
  }, f.name), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      lineHeight: 1.4
    }
  }, f.meaning))))))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      borderLeft: '3px solid var(--amber)',
      background: 'var(--amber-dim)',
      fontSize: 13.5,
      fontWeight: 600,
      margin: '4px 0 8px'
    }
  }, W.verdict), /*#__PURE__*/React.createElement(Fold, {
    title: "Week KPIs"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6,1fr)',
      gap: 10
    }
  }, W.kpis.map(([k, v, c]) => /*#__PURE__*/React.createElement(Figure, {
    key: k,
    label: k,
    value: v,
    color: c ? 'var(--' + c + ')' : undefined,
    size: 16
  })))), /*#__PURE__*/React.createElement(Fold, {
    title: "Day by day"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,1fr)',
      gap: 8
    }
  }, days.slice(-5).map(d => /*#__PURE__*/React.createElement("div", {
    key: d.d,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: d.pnl,
    peak: d.peak,
    trough: d.trough,
    height: 70
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.mono,
      fontSize: 12,
      color: pc(d.pnl)
    }
  }, fmtS(d.pnl)), /*#__PURE__*/React.createElement(FormTag, {
    form: maruForm(d)
  }))))), /*#__PURE__*/React.createElement(Fold, {
    title: "Money \xD7 process"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8
    }
  }, [['Earned it', '2', 'var(--green)'], ['Got away with it', '1', 'var(--amber)'], ['Cost of business', '1', 'var(--text-mid)'], ['Self-inflicted', '1', 'var(--red)']].map(([t, n, c]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      padding: '10px 12px',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-tile)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: c
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.mono,
      fontSize: 20,
      color: c
    }
  }, n))))), /*#__PURE__*/React.createElement(Fold, {
    title: "Where the losses came from",
    sub: "Loss attribution, one cause per losing trade"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 22,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, (() => {
    const parts = [['Revenge re-entry', 140, 'var(--red)'], ['Oversized', 90, 'var(--amber)'], ['Cut winner early', 60, 'var(--accent)'], ['Outside session', 40, 'var(--text-dim)']];
    const tot = parts.reduce((a, p) => a + p[1], 0);
    let acc = 0;
    const R = 52,
      C = 2 * Math.PI * R;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
      width: "140",
      height: "140",
      viewBox: "0 0 140 140"
    }, parts.map(([n, v, c]) => {
      const len = v / tot * C;
      const el = /*#__PURE__*/React.createElement("circle", {
        key: n,
        cx: "70",
        cy: "70",
        r: R,
        fill: "none",
        stroke: c,
        strokeWidth: "18",
        strokeDasharray: len + ' ' + (C - len),
        strokeDashoffset: -acc,
        transform: "rotate(-90 70 70)"
      });
      acc += len;
      return el;
    }), /*#__PURE__*/React.createElement("text", {
      x: "70",
      y: "68",
      textAnchor: "middle",
      fontSize: "17",
      fontWeight: "700",
      fill: "var(--text)",
      fontFamily: "var(--font-mono)"
    }, fmt(-tot)), /*#__PURE__*/React.createElement("text", {
      x: "70",
      y: "86",
      textAnchor: "middle",
      fontSize: "9",
      fill: "var(--text-dim)"
    }, "lost this week")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 6,
        fontSize: 12.5
      }
    }, parts.map(([n, v, c]) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 10,
        height: 10,
        borderRadius: 2,
        background: c
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 130
      }
    }, n), /*#__PURE__*/React.createElement("span", {
      style: v2.mono
    }, fmt(-v))))));
  })())), /*#__PURE__*/React.createElement(Fold, {
    title: "Notes & commitment"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13
    }
  }, W.commit), /*#__PURE__*/React.createElement("textarea", {
    rows: "2",
    style: {
      ...vin,
      marginTop: 8
    },
    placeholder: "Add a note for next week"
  }))), /*#__PURE__*/React.createElement(Fold, {
    title: "Forensics",
    sub: F.coverage
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(VSeg, {
    options: [{
      value: 'all',
      label: 'All (93)'
    }, {
      value: 'm',
      label: 'Measured (7)'
    }, {
      value: 'n',
      label: 'Not measured (86)'
    }],
    value: ff,
    onChange: setFf,
    size: 11
  })), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12.5,
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Day', 'In', 'Side', 'Size', 'P&L', 'Hold', 'MAE', 'MFE'].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      ...vlbl,
      textAlign: 'left',
      padding: '6px 4px',
      borderBottom: '1px solid var(--border)'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, F.rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, r.map((c, j) => /*#__PURE__*/React.createElement("td", {
    key: j,
    style: {
      padding: '7px 4px',
      fontFamily: j > 3 ? 'var(--font-mono)' : 'inherit',
      color: j === 4 ? pc(c) : 'var(--text)'
    }
  }, j === 4 ? fmtS(c) : j > 5 ? c + ' pt' : c))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 0',
      fontSize: 12.5,
      color: 'var(--text-dim)'
    }
  }, "Full daily journal with every trade lives in the ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text)'
    }
  }, "Journal"), " tab."));
}

/* Rules — enforced rules, alignment, ladder, roadmap */
function Rules2({
  notify
}) {
  const [mind, setMind] = React.useState(PP.mind);
  const [nv, setNv] = React.useState('');
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "rules",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement(Fold, {
    title: "Rules as enforced",
    sub: PP.rules.length + ' limits · each with the day it changed'
  }, PP.rules.map(([k, v, d, why]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'grid',
      gridTemplateColumns: '150px 1fr auto',
      gap: 12,
      padding: '7px 0',
      borderBottom: '1px solid var(--border)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: v2.mono
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      textAlign: 'right'
    }
  }, d, why ? ' · ' + why : ''))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 8
    }
  }, "Source: rules.json, read at runtime. Edit it there, not here.")), /*#__PURE__*/React.createElement(Fold, {
    title: "Prop-firm basics",
    sub: "Plain-English for a new trader"
  }, PP.basics.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      padding: '8px 0',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-mid)',
      lineHeight: 1.5,
      marginTop: 2
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 8
    }
  }, "Ask Jessi any of these in the chat for more. \uD83D\uDCAC")), /*#__PURE__*/React.createElement(Fold, {
    title: "Firm directory",
    sub: "Common futures & forex prop firms \u2014 reference, not a recommendation"
  }, ['futures', 'forex'].map(gr => /*#__PURE__*/React.createElement("div", {
    key: gr,
    style: {
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      margin: '6px 0'
    }
  }, gr === 'futures' ? 'Futures' : 'Forex / CFD · coming soon'), PP.firms.filter(f => f.type === gr).map(f => /*#__PURE__*/React.createElement("div", {
    key: f.name,
    style: {
      display: 'grid',
      gridTemplateColumns: '130px 1fr',
      gap: '2px 14px',
      padding: '8px 0',
      borderBottom: '1px solid var(--border)',
      opacity: gr === 'forex' ? .7 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, f.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-mid)'
    }
  }, f.model, " \xB7 ", f.sizes, " \xB7 payout ", f.payout), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 2
    }
  }, f.note)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k
    }
  }, "Jessi stays neutral and never names a firm for a commission. Partner offers, if any, live only on the labelled Partners shelf.")), /*#__PURE__*/React.createElement(Fold, {
    title: "Alignment \xB7 notes & armed lessons",
    sub: mind.filter(m => m[0] === 'Armed').length + ' armed'
  }, mind.map(([t, x], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      padding: '6px 0',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '.06em',
      color: t === 'Armed' ? 'var(--accent)' : 'var(--text-dim)',
      width: 48,
      flex: 'none',
      paddingTop: 2
    }
  }, t.toUpperCase()), /*#__PURE__*/React.createElement("span", null, x))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: nv,
    onChange: e => setNv(e.target.value),
    placeholder: "New note or lesson",
    style: vin
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (nv) {
        setMind([...mind, ['Note', nv]]);
        setNv('');
      }
    },
    style: v2.chip
  }, "+ Add entry"))), /*#__PURE__*/React.createElement(Fold, {
    title: "Size ladder",
    sub: "plan vs actual"
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("tbody", null, PP.ladder.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r[0],
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, r.map((c, j) => /*#__PURE__*/React.createElement("td", {
    key: j,
    style: {
      padding: '7px 4px',
      fontFamily: j === 1 || j === 3 ? 'var(--font-mono)' : 'inherit',
      color: j === 2 ? 'var(--text-mid)' : 'var(--text)'
    }
  }, c)))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('Ladder actuals reset.'),
    style: {
      ...v2.link,
      marginTop: 8
    }
  }, "\u21BA Reset actuals")), /*#__PURE__*/React.createElement(Fold, {
    title: "Roadmap \xB7 90-day apprenticeship",
    sub: "Stage 1 \xB7 day 23 of 30"
  }, PP.roadmap.map(([n, st, g, s]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      padding: '10px 0',
      borderBottom: '1px solid var(--border)',
      opacity: s === 'locked' ? .6 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", null, n), /*#__PURE__*/React.createElement("span", {
    style: {
      ...v2.k,
      color: s === 'current' ? 'var(--accent)' : 'var(--text-dim)'
    }
  }, st)), /*#__PURE__*/React.createElement("div", {
    style: v2.k
  }, "Gate: ", g))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      marginTop: 8
    }
  }, "Stages unlock on process, not P&L. Daily protocol ~25 min around a 1\u20132 h session.")));
}

/* Accounts — reuse clean AccountsTab + lifetime + all-accounts report */
function Accounts2({
  state,
  notify
}) {
  const L = PP.lifetime;
  const [cls, setCls] = React.useState(PP.assetClass || 'futures');
  return /*#__PURE__*/React.createElement("div", {
    "data-tour": "accounts"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '16px 0 6px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Asset class"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      padding: 2,
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-btn)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setCls('futures'),
    style: {
      fontFamily: 'inherit',
      fontSize: 12.5,
      padding: '6px 14px',
      border: 'none',
      borderRadius: 'var(--radius-btn)',
      background: cls === 'futures' ? 'var(--surface)' : 'transparent',
      boxShadow: cls === 'futures' ? '0 0 0 1px var(--border)' : 'none',
      color: 'var(--text)',
      fontWeight: cls === 'futures' ? 600 : 400,
      cursor: 'pointer'
    }
  }, "Futures"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setCls('forex');
      notify && notify('Forex / CFD accounts are coming soon. 🚧');
    },
    style: {
      fontFamily: 'inherit',
      fontSize: 12.5,
      padding: '6px 14px',
      border: 'none',
      borderRadius: 'var(--radius-btn)',
      background: cls === 'forex' ? 'var(--surface)' : 'transparent',
      boxShadow: cls === 'forex' ? '0 0 0 1px var(--border)' : 'none',
      color: cls === 'forex' ? 'var(--text)' : 'var(--text-dim)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, "Forex / CFD ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '.05em',
      padding: '1px 5px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid var(--amber)',
      color: 'var(--amber)'
    }
  }, "SOON"))), /*#__PURE__*/React.createElement("span", {
    style: {
      ...cl.k,
      flex: 1,
      minWidth: 120
    }
  }, cls === 'forex' ? 'Percentage-drawdown firms (FTMO, TFT…) — base is ready, data lands later.' : 'Dollar trailing-drawdown firms (Apex, Topstep, Tradeify…).')), cls === 'forex' ? /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '10px 0 4px',
      padding: '22px',
      border: '1px dashed var(--border2)',
      borderRadius: 'var(--radius-card)',
      background: 'var(--surface2)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 17
    }
  }, "Forex / CFD \u2014 coming soon \uD83D\uDEA7"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-mid)',
      maxWidth: '52ch',
      margin: '8px auto 0',
      lineHeight: 1.55
    }
  }, "The same loop works for percentage-drawdown firms. Your family, recovery and journal are built to carry forex accounts \u2014 we are wiring the data feeds and firm rules next. Switch back to Futures to use the beta.")) : /*#__PURE__*/React.createElement(AccountsTab, {
    state: state
  }), /*#__PURE__*/React.createElement(Fold, {
    title: "Lifetime record",
    sub: "Every account, read-only"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    label: "Accounts",
    value: L.accounts,
    size: 16
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Trading days",
    value: L.days,
    size: 16
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Net",
    value: fmtS(L.net),
    color: pc(L.net),
    size: 16
  }), /*#__PURE__*/React.createElement(Figure, {
    label: "Best day",
    value: L.best,
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => notify('All-accounts report opened.'),
    style: v2.link
  }, "Open all-accounts report")));
}
Object.assign(window, {
  OverviewTab,
  Today2,
  Checklist2,
  Review2,
  Rules2,
  Accounts2,
  CHART_TOOLS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v2-tour.jsx
try { (() => {
// Guided tour: spotlight + Next. Each step names where a function lives so nothing is hidden.
const TOUR = [{
  sel: 'tabs',
  tab: 'overview',
  t: 'Six places, one job each',
  b: 'Overview shows every tab’s summary — click any card. Today = trade the session. Checklist = pre-trade gate. Review = journal, week, forensics. Rules = limits, lessons, ladder, roadmap. Accounts = recovery, family, costs.'
}, {
  sel: 'ov-today',
  tab: 'overview',
  t: 'Overview',
  b: 'One screen, no scrolling. Each card is a live summary of its tab; the arrow opens the detail.'
}, {
  sel: 'left',
  tab: 'overview',
  t: 'Left panel — account health',
  b: 'Cushion to floor is the one big number. Below: Since your last exit (always open), today’s Maru, then three rows that unfold in place — Day plan (size cap 2–6, day done at, stops left, streak gate), Account (balances + breached / cleared / payout actions), No-trade windows (whole week + mark on chart).'
}, {
  sel: 'last-exit',
  tab: 'overview',
  t: 'Since your last exit',
  b: 'Verdict, points and dollars at 2 and 4 contracts, bias match — and 📍 Mark exit on chart.'
}, {
  sel: 'end',
  tab: 'overview',
  t: 'End session vs End day',
  b: 'End session runs Jessi’s coaching review and opens the Day recap. End day & save writes the snapshot. Different weight on purpose.'
}, {
  sel: 'guards',
  tab: 'overview',
  t: 'Guards',
  b: 'Size guard, per-trade stop and protection — three dots, always named in the menu. Red pulsing = blind. Click a guard to arm / disarm; Repair re-reads the broker panel.'
}, {
  sel: 'feed',
  tab: 'overview',
  t: 'Feed + Kill TradingView',
  b: 'The live-feed self-test (chart bridge, broker panel, bar archive), Re-run, and Kill / Reconnect TradingView. A dead feed puts a red bar across the whole app.'
}, {
  sel: 'chart-tools-bar',
  tab: 'overview',
  t: 'Chart tools — from anywhere',
  b: 'Mark London / NY levels, news, last exit; alerts on levels; Power of 3; scan watchlist. Also in the Today tab.'
}, {
  sel: 'who',
  tab: 'overview',
  t: 'YOU / ASSIST',
  b: 'Who places trades. In ASSIST the app proposes a ticket and you confirm each one — nothing is sent without your click.'
}, {
  sel: 'account',
  tab: 'overview',
  t: 'Account switch',
  b: 'Opens the account picker (also shown on launch). Stage and size live here.'
}, {
  sel: 'today',
  tab: 'today',
  t: 'Today',
  b: 'Brief · Setup (bias, key level, framework, last signal) · Trade ticket (Confirm / Dismiss) · Playbooks (live + shadow switches) · Monitors (engulf 1H/30M/15M/5M, FVG, SFP, P3 — Check now) · Trades with “if held”, Reconcile export. Full analysis + Chart tools in the header. All folded until you open them.'
}, {
  sel: 'checklist',
  tab: 'checklist',
  t: 'Checklist — 12 sections',
  b: 'Loop focus, screen time, body check, session, today’s plan, playbook, 5-step framework, HTF alignment, liquidity & structure, 5M entry, risk gate, weekly trend. Pre-trade done / Skip today at the top.'
}, {
  sel: 'journal',
  tab: 'journal',
  t: 'Journal — every trade',
  b: 'Stats for the account you are trading (Day / Week / Month / All), five chart views, the full trade table with filters and search. Click a trade for its detail: entry, exit, hold, MAE/MFE, if-held, mood, mistake, note, screenshots. The Lifetime switch shows every account together, read-only.'
}, {
  sel: 'review',
  tab: 'review',
  t: 'Review',
  b: 'Month: stats, calendar / Marus / equity, discipline radar, patterns. Week: verdict, KPIs, day by day, money × process, commitment. Always: Forensics (MAE/MFE with coverage) and the Journal with save + analyze good trade.'
}, {
  sel: 'rules',
  tab: 'rules',
  t: 'Rules',
  b: 'Rules as enforced (with the day each changed), Alignment notes & armed lessons, size ladder (reset actuals), 90-day roadmap.'
}, {
  sel: 'accounts',
  tab: 'accounts',
  t: 'Accounts',
  b: 'Recovery %, the family tree, next-account gate, costs + ledger, lifetime record, all-accounts report, partner shelf.'
}, {
  sel: 'jessi',
  tab: 'accounts',
  t: 'Jessi',
  b: 'Last three messages show; ▸ collapses. Debate / Scalper modes, ↻ refresh, 🎙 voice. Hint chips appear when you type.'
}, {
  sel: 'hud',
  tab: 'accounts',
  t: 'Guardrail HUD + Log trade',
  b: 'The live guardrail line from the original bottom bar. Click it to open the quick Log trade inputs.'
}, {
  sel: 'tour-btn',
  tab: 'overview',
  t: 'That’s everything',
  b: 'Reopen this tour any time. ⛶ hides everything except the tab content for reading.'
}];
function Tour({
  step,
  setStep,
  setTab,
  onClose
}) {
  const s = TOUR[step];
  const [r, setR] = React.useState(null);
  React.useEffect(() => {
    setTab(s.tab);
    const f = () => {
      const el = document.querySelector('[data-tour="' + s.sel + '"]');
      setR(el ? el.getBoundingClientRect() : null);
    };
    const t = setTimeout(f, 60);
    addEventListener('resize', f);
    return () => {
      clearTimeout(t);
      removeEventListener('resize', f);
    };
  }, [step]);
  const pad = 6,
    W = innerWidth,
    H = innerHeight;
  const box = r ? {
    x: r.left - pad,
    y: r.top - pad,
    w: r.width + pad * 2,
    h: Math.min(r.height + pad * 2, H - r.top + pad - 8)
  } : null;
  const cardW = 340;
  let cx = box ? Math.min(Math.max(12, box.x), W - cardW - 12) : W / 2 - cardW / 2,
    cy = box ? box.y + box.h + 12 + 190 < H ? box.y + box.h + 12 : Math.max(12, box.y - 200) : H / 2 - 90;
  if (box && box.h > H * 0.6) {
    cx = Math.min(box.x + box.w + 12, W - cardW - 12);
    cy = Math.max(12, Math.min(box.y + 20, H - 220));
    if (box.x + box.w + cardW + 24 > W) cx = Math.max(12, box.x + box.w - cardW - 16);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 90
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: W,
    height: H,
    style: {
      position: 'absolute',
      inset: 0
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("mask", {
    id: "tm"
  }, /*#__PURE__*/React.createElement("rect", {
    width: W,
    height: H,
    fill: "#fff"
  }), box && /*#__PURE__*/React.createElement("rect", {
    x: box.x,
    y: box.y,
    width: box.w,
    height: box.h,
    rx: "8",
    fill: "#000"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: W,
    height: H,
    fill: "rgba(0,0,0,.55)",
    mask: "url(#tm)"
  }), box && /*#__PURE__*/React.createElement("rect", {
    x: box.x,
    y: box.y,
    width: box.w,
    height: box.h,
    rx: "8",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "2"
  })), /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-label": "Tour",
    style: {
      position: 'absolute',
      left: cx,
      top: cy,
      width: cardW,
      background: 'var(--surface)',
      border: '1px solid var(--border2)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-3)',
      padding: '16px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...v2.k,
      fontSize: 10.5,
      letterSpacing: '.08em',
      textTransform: 'uppercase'
    }
  }, "Step ", step + 1, " of ", TOUR.length), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 16,
      margin: '4px 0 6px'
    }
  }, s.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.55,
      color: 'var(--text-mid)'
    }
  }, s.b), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: v2.link
  }, "Skip"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), step > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: () => setStep(step - 1),
    style: v2.chip
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    onClick: () => step < TOUR.length - 1 ? setStep(step + 1) : onClose(),
    style: {
      ...v2.chip,
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      border: 'none',
      fontWeight: 600
    }
  }, step < TOUR.length - 1 ? 'Next →' : 'Done'))));
}
Object.assign(window, {
  Tour,
  TOUR
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v2-tour.jsx", error: String((e && e.message) || e) }); }

// ui_kits/payoutpartner/v3-chat.jsx
try { (() => {
// v3: chat is the center and primary surface. Account panel left, chat center, tab opens over the chat.
// Rich reply cards (ticket, checklist, trade render) + plain text + action buttons. Quick actions above input.
const QA = [['◎', 'Full analysis', 'analyze'], ['✓', 'Run checklist', 'checklist'], ['📍', 'Mark NY levels', 'mark ny'], ['⚖', '4H bias', '4H bias'], ['◱', 'Power of 3', 'po3'], ['▤', 'Log a trade', 'log trade']];
function Card3({
  accent,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid ' + (accent || 'var(--border)'),
      borderLeft: '3px solid ' + (accent || 'var(--accent)'),
      borderRadius: 'var(--radius-card)',
      background: 'var(--surface)',
      padding: '12px 14px',
      marginTop: 8
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--text-dim)',
      marginBottom: 8
    }
  }, title), children);
}
function TicketCard({
  notify,
  onDone
}) {
  const T = PP.ticket;
  const [s, setS] = React.useState(null);
  if (s) return /*#__PURE__*/React.createElement(Card3, {
    accent: s === 'placed' ? 'var(--green)' : 'var(--text-dim)',
    title: "Trade ticket"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13
    }
  }, s === 'placed' ? 'Placed: ' + T.side + ' ' + T.qty + ' MNQ with stop and target. Logged to the ledger.' : 'Ticket dismissed.'));
  return /*#__PURE__*/React.createElement(Card3, {
    accent: "var(--amber)",
    title: "Trade ticket \xB7 awaiting confirm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 10,
      marginBottom: 10
    }
  }, [['Entry', T.entry.toFixed(2), ''], ['Stop', T.stop.toFixed(2), 'var(--red)'], ['Target', T.target.toFixed(2), 'var(--green)'], ['R / R', '$' + T.risk + ' / $' + T.reward, '']].map(([l, v, c]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-dim)'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      color: c || 'var(--text)'
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setS('placed');
      notify && notify('Ticket placed.');
      onDone && onDone();
    },
    style: {
      fontFamily: 'inherit',
      fontSize: 12.5,
      fontWeight: 600,
      padding: '7px 14px',
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      cursor: 'pointer'
    }
  }, "Confirm to place"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setS('no'),
    style: {
      fontFamily: 'inherit',
      fontSize: 12.5,
      padding: '7px 14px',
      borderRadius: 'var(--radius-btn)',
      border: '1px solid var(--border)',
      background: 'var(--surface2)',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, "Dismiss")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-dim)',
      marginTop: 8
    }
  }, "Nothing is sent without your click."));
}
function ChecklistCard({
  go
}) {
  const items = [['Loop focus', true], ['Body check', true], ['Session', true], ['Today’s plan', true], ['Playbook', true], ['5-step framework', true], ['HTF alignment', false], ['Liquidity & structure', false], ['5M entry', false], ['Risk gate', false]];
  const n = items.filter(i => i[1]).length;
  return /*#__PURE__*/React.createElement(Card3, {
    accent: "var(--amber)",
    title: 'Pre-trade checklist · ' + n + '/12'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 4,
      marginBottom: 8
    }
  }, items.slice(0, 6).map(([l, d]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      fontSize: 12.5,
      color: d ? 'var(--text-dim)' : 'var(--text)'
    }
  }, d ? '✓' : '○', " ", l)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-dim)'
    }
  }, "\u2026and ", items.length - 6, " more")), /*#__PURE__*/React.createElement("button", {
    onClick: () => go('checklist'),
    style: {
      fontFamily: 'inherit',
      fontSize: 12.5,
      fontWeight: 600,
      padding: '6px 12px',
      borderRadius: 'var(--radius-btn)',
      border: '1px solid var(--accent)',
      background: 'var(--accent-dim)',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, "Open full checklist \u2192"));
}
function ReadingCard() {
  return /*#__PURE__*/React.createElement(Card3, {
    title: "Live chart reading \xB7 MNQ 15M"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 10,
      fontSize: 12.5
    }
  }, [['Price', '20,423.50'], ['4H bias', 'Conflicted'], ['15M', 'engulf 19:15 bearish'], ['PDH', '21,450'], ['PDL', '21,210'], ['Range', '77 pt']].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-dim)'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, v)))));
}
function TradeRender({
  go
}) {
  const t = PP.trades[0];
  return /*#__PURE__*/React.createElement(Card3, {
    title: "Trade 10:42 \xB7 Long 2 MNQ"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Maru, {
    pnl: t.pnl,
    peak: 60,
    trough: -20,
    height: 54
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 17,
      fontWeight: 600,
      color: pc(t.pnl)
    }
  }, fmtS(t.pnl)), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-dim)'
    }
  }, "If held +5m ", fmtS(t.h5), " \xB7 EOD ", fmtS(t.eod)))), /*#__PURE__*/React.createElement("button", {
    onClick: () => go('journal'),
    style: {
      fontFamily: 'inherit',
      fontSize: 12,
      marginTop: 8,
      background: 'none',
      border: 'none',
      color: 'var(--accent)',
      cursor: 'pointer',
      padding: 0
    }
  }, "Open in Journal \u2192"));
}
function reply(x, api) {
  const q = x.toLowerCase();
  // industry knowledge first (works even for a brand-new trader, beyond the running account)
  for (const [k, a] of PP.faq || []) {
    if (q.includes(k) || k.split(' ').every(w => w.length > 3 && q.includes(w))) return {
      type: 'coach',
      text: a
    };
  }
  if (/what|how|explain|mean|firm|industry|rule|beginner|new|start/.test(q) && /eval|fund|draw|payout|propfirm|prop firm|consist|forex|cfd|firm/.test(q)) return {
    type: 'coach',
    text: 'Short version 👇 — an evaluation is a paid test to a profit target under a drawdown wall; pass it and you trade their money for 80–90% of the profit. Ask me about trailing drawdown, the daily loss limit, the consistency rule, or forex, and I will keep it to the point.'
  };
  if (/log|ticket|place|buy|sell|long|short/.test(q)) return {
    type: 'coach',
    text: 'Here is the ticket from your pre-marked zone on ' + (PP.activeInstrument || 'MNQ') + '. ✅ Confirm to place — nothing goes without your click.',
    card: 'ticket'
  };
  if (/check|pre-?session|pre-?trade/.test(q)) return {
    type: 'coach',
    text: 'Pre-trade checklist 📋 — 7 of 12. Finish it and the day clears to GO.',
    card: 'checklist'
  };
  if (/read|price|chart|bias|engulf|level|4h|15m/.test(q)) return {
    type: 'coach',
    text: 'Live read on ' + (PP.activeInstrument || 'MNQ') + ' 👀. 4H is conflicted, so there is no side yet — wait for 4H and 1H to agree.',
    card: 'reading'
  };
  if (/mark|draw|alert/.test(q)) {
    api.notify('📍 Levels drawn on the chart.');
    return {
      type: 'coach',
      text: 'Done ✅ — NY levels drawn on the chart and alerts set.'
    };
  }
  if (/trade|last|held|forensic/.test(q)) return {
    type: 'coach',
    text: 'Your last trade, rendered as Maru 🕯️. You exited early on a winner again.',
    card: 'trade'
  };
  if (/po3|power/.test(q)) return {
    type: 'coach',
    text: 'Power of 3 ◱ — 15M is in Manipulation. No distribution yet, so not a trade. ✋'
  };
  if (/recover|account|payout|family/.test(q)) {
    api.go('accounts');
    return {
      type: 'coach',
      text: 'Recovery is 73% 📊. Opening Accounts so you can see the family and the gate.'
    };
  }
  if (/hi|hello|hey|yo\b/.test(q)) return {
    type: 'coach',
    text: 'Hey 👋 I read every tab, your ledger and the live chart. Ask me to run the checklist, pull a reading, log a trade, or explain anything about prop firms.'
  };
  return {
    type: 'coach',
    text: 'I can answer two things 🤝 — your running account (any number, any trade, the live chart) and the prop-firm industry (evals, drawdown, payouts, consistency, forex). Try “what is trailing drawdown?” or “run the checklist”.'
  };
}
function V3Chat({
  msgs,
  setMsgs,
  size,
  setSize,
  notify,
  go
}) {
  const [v, setV] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = 1e6;
  }, [msgs]);
  const send = x => {
    const q = (x ?? v).trim();
    if (!q) return;
    setV('');
    setMsgs(m => [...m, {
      role: 'user',
      text: q
    }, {
      role: 'assistant',
      typing: true
    }]);
    setTimeout(() => setMsgs(m => {
      const base = m.filter(z => !z.typing);
      return [...base, reply(q, {
        notify,
        go
      })];
    }), 620);
  };
  const W = {
    S: 620,
    M: 820,
    L: 1200
  }[size];
  const card = c => c === 'ticket' ? /*#__PURE__*/React.createElement(TicketCard, {
    notify: notify,
    onDone: () => {}
  }) : c === 'checklist' ? /*#__PURE__*/React.createElement(ChecklistCard, {
    go: go
  }) : c === 'reading' ? /*#__PURE__*/React.createElement(ReadingCard, null) : c === 'trade' ? /*#__PURE__*/React.createElement(TradeRender, {
    go: go
  }) : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: W,
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      transition: 'max-width .18s'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 20px 6px'
    }
  }, /*#__PURE__*/React.createElement(VDot, {
    c: "var(--green)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--display-weight)',
      letterSpacing: 'var(--display-tracking)',
      fontSize: 15
    }
  }, "Jessi"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-dim)'
    }
  }, "reads every tab, the ledger and the live chart"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-dim)'
    }
  }, "Chat size"), /*#__PURE__*/React.createElement(VSeg, {
    options: ['S', 'M', 'L'],
    value: size,
    onChange: setSize,
    size: 11
  })), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '10px 20px 6px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, msgs.map((m, i) => m.role === 'user' ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      alignSelf: 'flex-end',
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-bubble)',
      padding: '9px 13px',
      fontSize: 13.5,
      maxWidth: '80%'
    }
  }, m.text) : /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      alignSelf: 'flex-start',
      maxWidth: '88%',
      width: m.card ? '100%' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '8px 1fr',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: JT[m.type || 'coach'],
      marginTop: 7
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.55,
      color: m.type === 'fix' ? 'var(--text-dim)' : 'var(--text)'
    }
  }, m.typing ? /*#__PURE__*/React.createElement("span", {
    className: "rf-typing",
    "aria-label": "Jessi is typing"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)) : /*#__PURE__*/React.createElement(React.Fragment, null, m.type === 'warn' && /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--red)',
      fontWeight: 600
    }
  }, "Rule break \xB7 "), m.text), m.card && card(m.card), m.replies && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 8
    }
  }, m.replies.map(r => /*#__PURE__*/React.createElement("button", {
    key: r,
    onClick: () => send(r),
    style: {
      whiteSpace: 'nowrap',
      fontFamily: 'inherit',
      fontSize: 12,
      padding: '5px 12px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid var(--border2)',
      background: 'transparent',
      color: 'var(--text)',
      cursor: 'pointer'
    }
  }, r)))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 20px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginBottom: 8
    }
  }, QA.map(([ic, l, cmd]) => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => send(cmd),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'inherit',
      fontSize: 12,
      padding: '5px 11px',
      borderRadius: 'var(--radius-chip)',
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      color: 'var(--text-mid)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, ic), l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-bubble)',
      padding: '5px 5px 5px 16px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: v,
    onChange: e => setV(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "Ask about any number, trade, or the live chart\u2026",
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text)',
      fontFamily: 'inherit',
      fontSize: 14,
      height: 34
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Voice",
    title: "Voice in / voice out",
    style: {
      width: 34,
      height: 34,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'transparent',
      color: 'var(--text-dim)',
      cursor: 'pointer'
    }
  }, "\uD83C\uDF99"), /*#__PURE__*/React.createElement("button", {
    onClick: () => send(),
    "aria-label": "Send",
    style: {
      width: 34,
      height: 34,
      borderRadius: 'var(--radius-btn)',
      border: 'none',
      background: 'var(--accent)',
      color: 'var(--accent-active-text)',
      cursor: 'pointer',
      fontWeight: 800
    }
  }, "\u2191")))));
}
Object.assign(window, {
  V3Chat
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/payoutpartner/v3-chat.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ruleframe-site/Hero.jsx
try { (() => {
const FEED = [['19:04', 'ok', /*#__PURE__*/React.createElement(React.Fragment, null, "Kill zone ", /*#__PURE__*/React.createElement("em", null, "OPEN"), " \u2014 NY 09:30 ET \u2192 19:00 IST"), 'session-windows'], ['19:11', 'half', /*#__PURE__*/React.createElement(React.Fragment, null, "Playbook A engulf 15M \u2014 ", /*#__PURE__*/React.createElement("em", null, "rejected"), ", LL-LH structure"), 'signal-ledger'], ['19:26', 'full', /*#__PURE__*/React.createElement(React.Fragment, null, "Filled 2 MNQ long @ 20418.25 \u2014 stop $300 / target $600"), 'position-events'], ['19:31', 'warn', /*#__PURE__*/React.createElement(React.Fragment, null, "IN TRADE \u2014 peak ", /*#__PURE__*/React.createElement("em", null, "+1.4R"), ", given back 0.6R, thesis intact"), 'in-trade'], ['19:38', 'stop', /*#__PURE__*/React.createElement(React.Fragment, null, "SIZE GUARD \u2014 read ", /*#__PURE__*/React.createElement("em", null, "5 lots"), " twice. Reducing 3."), 'oversize-guard'], ['19:39', 'ok', /*#__PURE__*/React.createElement(React.Fragment, null, "Broker accepted. Position ", /*#__PURE__*/React.createElement("em", null, "2"), ". Logged to ledger."), 'order-gateway'], ['19:52', 'half', /*#__PURE__*/React.createElement(React.Fragment, null, "THE LOOP \u2014 4th oversize in 19 days, ", /*#__PURE__*/React.createElement("em", null, "$5,516"), " cumulative"), 'pattern-memory']];
function Hero() {
  const {
    RfButton,
    RfLabel
  } = window.RuleframeDesignSystem_c98a07;
  const [n, setN] = React.useState(3);
  React.useEffect(() => {
    if (n >= FEED.length) return;
    const t = setTimeout(() => setN(n + 1), 1400);
    return () => clearTimeout(t);
  }, [n]);
  const over = n >= 5 && n < 6;
  return /*#__PURE__*/React.createElement("div", {
    className: "hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(RfLabel, {
    boxed: true,
    dot: true,
    style: {
      marginBottom: 26
    }
  }, "CRISP \xB7 MNQ & MGC \xB7 one trader"), /*#__PURE__*/React.createElement("h1", null, "A trading desk that ", /*#__PURE__*/React.createElement("span", {
    className: "quiet"
  }, "argues back.")), /*#__PURE__*/React.createElement("p", {
    className: "standfirst"
  }, "It reads your live TradingView chart and your broker panel every few seconds, holds you to a rulebook where ", /*#__PURE__*/React.createElement("b", null, "no number exists without the day it changed and what that day cost"), ", and reduces the position when you go over your own cap."), /*#__PURE__*/React.createElement("ul", {
    className: "checks"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "tick"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "Kill Zone"), " \u2014 trading is only in session, and the windows track the real London and New York opens through both DST shifts.")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "tick"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "Size Guard"), " \u2014 two confirming reads above your cap and it sends a reducing order. Never a flip, never a flatten.")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "tick"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "Forensics"), " \u2014 MAE/MFE per trade against archived bars, with coverage reported before any figure."))), /*#__PURE__*/React.createElement("div", {
    className: "hero-actions"
  }, /*#__PURE__*/React.createElement(RfButton, {
    href: "#run"
  }, "Set up your playbook"), /*#__PURE__*/React.createElement(RfButton, {
    variant: "ghost",
    href: "#spine"
  }, "See how it works")), /*#__PURE__*/React.createElement("p", {
    className: "hero-foot"
  }, "Local only \xB7 one machine \xB7 no account, no signup, no cloud")), /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dots"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), "Session \xB7 NY \xB7 CME_MINI:MNQ1!", /*#__PURE__*/React.createElement("span", {
    className: "live"
  }, /*#__PURE__*/React.createElement("b", null), "Live")), /*#__PURE__*/React.createElement("dl", {
    className: "hud"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Buffer"), /*#__PURE__*/React.createElement("dd", {
    className: "num"
  }, "$1,875"), /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, "to the floor")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Day"), /*#__PURE__*/React.createElement("dd", {
    className: "num neg"
  }, "\u2212$84.20"), /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, "2 of 12 trades")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Size"), /*#__PURE__*/React.createElement("dd", {
    className: 'num' + (over ? ' neg' : '')
  }, over ? 5 : 2, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--rf-ink-3)'
    }
  }, "/4")), /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, over ? 'over cap' : 'within cap')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "Kill zone"), /*#__PURE__*/React.createElement("dd", {
    className: "num pos"
  }, "OPEN"), /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, "closes 21:00 IST"))), /*#__PURE__*/React.createElement("div", {
    className: "feed"
  }, FEED.slice(0, n).map(([t, g, txt, m], i) => /*#__PURE__*/React.createElement("div", {
    className: "feed-row",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, t), /*#__PURE__*/React.createElement("span", {
    className: 'g ' + g
  }), /*#__PURE__*/React.createElement("span", null, txt), /*#__PURE__*/React.createElement("span", {
    className: "m"
  }, m)))), n >= FEED.length && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 16px',
      borderTop: '1px solid var(--rf-rule-soft)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => setN(3),
    style: {
      cursor: 'pointer',
      fontFamily: 'var(--font-rf-mono)',
      fontSize: '.6875rem',
      color: 'var(--rf-ink-3)',
      letterSpacing: '.1em',
      textTransform: 'uppercase'
    }
  }, "\u21BB Replay session"))))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ruleframe-site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ruleframe-site/Nav.jsx
try { (() => {
function Nav() {
  const {
    RfButton
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap nav-in"
  }, /*#__PURE__*/React.createElement("a", {
    className: "logo",
    href: "#top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "logo-mark",
    "aria-hidden": "true"
  }), "Ruleframe"), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, ['How it works', 'CRISP', 'Panels', 'The Loop', 'Playbooks', 'Autonomy', 'FAQ'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#spine"
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "nav-cta"
  }, /*#__PURE__*/React.createElement(RfButton, {
    variant: "ghost",
    size: "sm",
    href: "#standing"
  }, "What is not verified"), /*#__PURE__*/React.createElement(RfButton, {
    size: "sm",
    href: "#run"
  }, "Run it"))));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ruleframe-site/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ruleframe-site/Sections.jsx
try { (() => {
function Strip() {
  return /*#__PURE__*/React.createElement("div", {
    className: "strip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("dl", {
    className: "strip-in"
  }, [['160', 'server modules, plus 23 in the browser — one Node process, no framework'], ['219', "test files on Node's own runner, covering every module that makes a decision"], ['125', 'inbound message types on one WebSocket, one dispatcher'], ['14', 'panels, from the pre-session checklist to lifetime cost']].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a
  }, /*#__PURE__*/React.createElement("dt", {
    className: "num"
  }, a), /*#__PURE__*/React.createElement("dd", null, b))))));
}
function Spine() {
  return /*#__PURE__*/React.createElement("section", {
    id: "spine"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head sec-head--mid"
  }, /*#__PURE__*/React.createElement("p", {
    className: "label"
  }, "00 \u2014 The shape of it"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "Context, rules, review \u2014 and risk never leaves the screen"), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, "Everything below is one of three things. Read the page in that order and it is a working loop rather than a feature list: what is true right now, what you already decided, and what it cost."))), /*#__PURE__*/React.createElement("div", {
    className: "cards"
  }, [['01 · Context', 'What is true right now', 'The live chart over the debugging port, the broker panel already connected inside it, the bar archive and the signal ledger — one picture, polled every few seconds.', 'Kill Zone · Inputs'], ['02 · Rules', 'What you already decided', 'One data file holds every limit, each value sitting beside the day it changed and what that day cost. The Size Guard acts on the cap without being asked; nothing else places without your press.', 'Playbooks · Autonomy'], ['03 · Review', 'What it actually cost', 'Per-trade excursion against archived bars with coverage stated first, and a memory that can say this is the fourth time in nineteen days and what the first three cost.', 'The Loop · Standing']].map(([cn, h, p, m]) => /*#__PURE__*/React.createElement("div", {
    className: "card",
    key: cn
  }, /*#__PURE__*/React.createElement("div", {
    className: "cn"
  }, cn), /*#__PURE__*/React.createElement("h4", null, h), /*#__PURE__*/React.createElement("p", null, p), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, m))))));
}
function Cta() {
  const {
    RfButton
  } = window.RuleframeDesignSystem_c98a07;
  return /*#__PURE__*/React.createElement("div", {
    className: "cta",
    id: "run"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("h2", null, "The buffer, not the profit"), /*#__PURE__*/React.createElement("p", null, "The drawdown floor only ever ratchets up. Touch it once and the account is gone \u2014 so the distance to it is the number this app puts in front of you all day, every day."), /*#__PURE__*/React.createElement("div", {
    className: "row"
  }, /*#__PURE__*/React.createElement(RfButton, {
    variant: "lamp",
    href: "#run"
  }, "Set up your playbook"), /*#__PURE__*/React.createElement(RfButton, {
    variant: "ghost",
    href: "#standing",
    style: {
      color: 'var(--rf-dark-ink)',
      borderColor: 'var(--rf-dark-rule)'
    }
  }, "Read what is not verified"))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", null, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot-brand"
  }, /*#__PURE__*/React.createElement("a", {
    className: "logo",
    href: "#top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "logo-mark"
  }), "Ruleframe"), /*#__PURE__*/React.createElement("p", null, "Ruleframe. A single-trader desk for Micro Nasdaq and Micro Gold futures. Built for one trader, on one machine. Not a product, not a signal service, not a bot.")), [['CRISP', ['Kill Zone', 'Size Guard', 'Forensics', 'Panels']], ['Measurement', ['Playbooks', 'The Loop', 'Failure chain', 'Autonomy gate']], ['Honesty', ['What is not verified', 'What is broken', 'The record', 'FAQ']]].map(([h, ls]) => /*#__PURE__*/React.createElement("div", {
    className: "foot-col",
    key: h
  }, /*#__PURE__*/React.createElement("h5", null, h), /*#__PURE__*/React.createElement("ul", null, ls.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top"
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    className: "foot-bar"
  }, /*#__PURE__*/React.createElement("span", null, "Personal tool \xB7 provided as-is \xB7 not financial advice"), /*#__PURE__*/React.createElement("span", null, "Local only \xB7 one machine"))));
}
Object.assign(window, {
  Strip,
  Spine,
  Cta,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ruleframe-site/Sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Bubble = __ds_scope.Bubble;

__ds_ns.ChatInput = __ds_scope.ChatInput;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ChoiceChip = __ds_scope.ChoiceChip;

__ds_ns.HintChip = __ds_scope.HintChip;

__ds_ns.NavButton = __ds_scope.NavButton;

__ds_ns.Segmented = __ds_scope.Segmented;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.DayTile = __ds_scope.DayTile;

__ds_ns.KpiTile = __ds_scope.KpiTile;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.RailRow = __ds_scope.RailRow;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.RfButton = __ds_scope.RfButton;

__ds_ns.RfLabel = __ds_scope.RfLabel;

__ds_ns.AlertBar = __ds_scope.AlertBar;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.StatusChip = __ds_scope.StatusChip;

__ds_ns.Verdict = __ds_scope.Verdict;

})();
