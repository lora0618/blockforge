import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { 
	PanelBody, 
	ToggleControl, 
	TextControl,
	ColorPicker,
	Card,
	CardBody
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.scss';
import './style.scss';

registerBlockType('blockforge/pricing-table', {
	edit: (props) => {
		const { attributes, setAttributes } = props;
		const { 
			plans, 
			whatsappNumber, 
			ctaText, 
			ctaTextHe, 
			isRtl, 
			showCurrency,
			showPerMonth,
			backgroundColor,
			accentColor
		} = attributes;

		const blockProps = useBlockProps({
			className: `blockforge-pricing-table ${isRtl ? 'is-rtl' : 'is-ltr'}`
		});

		const updatePlan = (planId, field, value) => {
			const updatedPlans = plans.map(plan => 
				plan.id === planId ? { ...plan, [field]: value } : plan
			);
			setAttributes({ plans: updatedPlans });
		};

		const getWhatsAppLink = (planTitle) => {
			const message = isRtl 
				? `שלום, אני מעוניין בחבילת ${planTitle}`
				: `Hello, I'm interested in the ${planTitle} plan`;
			return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
		};

		return (
			<>
				<InspectorControls>
					<PanelBody title={__('Settings', 'blockforge')} initialOpen={true}>
						<ToggleControl
							label={__('RTL Mode (Hebrew)', 'blockforge')}
							checked={isRtl}
							onChange={(value) => setAttributes({ isRtl: value })}
						/>
						<ToggleControl
							label={__('Show Currency Symbol', 'blockforge')}
							checked={showCurrency}
							onChange={(value) => setAttributes({ showCurrency: value })}
						/>
						<ToggleControl
							label={__('Show "Per Month" Text', 'blockforge')}
							checked={showPerMonth}
							onChange={(value) => setAttributes({ showPerMonth: value })}
						/>
					</PanelBody>

					<PanelBody title={__('WhatsApp Settings', 'blockforge')} initialOpen={true}>
						<TextControl
							label={__('WhatsApp Number', 'blockforge')}
							help={__('Include country code (e.g., 972549955666)', 'blockforge')}
							value={whatsappNumber}
							onChange={(value) => setAttributes({ whatsappNumber: value })}
						/>
						<TextControl
							label={__('CTA Button Text (English)', 'blockforge')}
							value={ctaText}
							onChange={(value) => setAttributes({ ctaText: value })}
						/>
						<TextControl
							label={__('CTA Button Text (Hebrew)', 'blockforge')}
							value={ctaTextHe}
							onChange={(value) => setAttributes({ ctaTextHe: value })}
						/>
					</PanelBody>

					<PanelBody title={__('Colors', 'blockforge')} initialOpen={false}>
						<Card>
							<CardBody>
								<p><strong>{__('Background Color', 'blockforge')}</strong></p>
								<ColorPicker
									color={backgroundColor}
									onChange={(value) => setAttributes({ backgroundColor: value })}
								/>
							</CardBody>
						</Card>
						<Card>
							<CardBody>
								<p><strong>{__('Accent Color', 'blockforge')}</strong></p>
								<ColorPicker
									color={accentColor}
									onChange={(value) => setAttributes({ accentColor: value })}
								/>
							</CardBody>
						</Card>
					</PanelBody>

					{plans.map((plan, index) => (
						<PanelBody 
							key={plan.id}
							title={`${__('Plan', 'blockforge')} ${index + 1}: ${isRtl ? plan.titleHe : plan.title}`}
							initialOpen={false}
						>
							<TextControl
								label={__('Title (English)', 'blockforge')}
								value={plan.title}
								onChange={(value) => updatePlan(plan.id, 'title', value)}
							/>
							<TextControl
								label={__('Title (Hebrew)', 'blockforge')}
								value={plan.titleHe}
								onChange={(value) => updatePlan(plan.id, 'titleHe', value)}
							/>
							<TextControl
								label={__('Price', 'blockforge')}
								value={plan.price}
								onChange={(value) => updatePlan(plan.id, 'price', value)}
								type="number"
							/>
							<ToggleControl
								label={__('Highlight This Plan', 'blockforge')}
								checked={plan.highlighted}
								onChange={(value) => updatePlan(plan.id, 'highlighted', value)}
							/>
						</PanelBody>
					))}
				</InspectorControls>

				<div 
					{...blockProps}
					style={{
						'--bf-pricing-bg': backgroundColor,
						'--bf-pricing-accent': accentColor
					}}
				>
					<div className="blockforge-pricing-table__grid">
						{plans.map((plan) => (
							<div 
								key={plan.id}
								className={`blockforge-pricing-table__plan ${plan.highlighted ? 'blockforge-pricing-table__plan--highlighted' : ''}`}
							>
								{plan.highlighted && (
									<div className="blockforge-pricing-table__badge">
										{isRtl ? 'מומלץ' : 'Recommended'}
									</div>
								)}
								<div className="blockforge-pricing-table__header">
									<h3 className="blockforge-pricing-table__title">
										{isRtl ? plan.titleHe : plan.title}
									</h3>
									<div className="blockforge-pricing-table__price">
										{showCurrency && <span className="blockforge-pricing-table__currency">{plan.currency}</span>}
										<span className="blockforge-pricing-table__amount">{plan.price}</span>
										{showPerMonth && (
											<span className="blockforge-pricing-table__period">
												{isRtl ? '/ חודש' : '/ month'}
											</span>
										)}
									</div>
								</div>
								<ul className="blockforge-pricing-table__features">
									{(isRtl ? plan.featuresHe : plan.features).map((feature, idx) => (
										<li key={idx} className="blockforge-pricing-table__feature">
											<span className="blockforge-pricing-table__checkmark">✓</span>
											{feature}
										</li>
									))}
								</ul>
								<a 
									href={getWhatsAppLink(isRtl ? plan.titleHe : plan.title)}
									className="blockforge-pricing-table__cta"
									target="_blank"
									rel="noopener noreferrer"
								>
									{isRtl ? ctaTextHe : ctaText}
								</a>
							</div>
						))}
					</div>
				</div>
			</>
		);
	},

	save: ({ attributes }) => {
		const { 
			plans, 
			whatsappNumber, 
			ctaText, 
			ctaTextHe, 
			isRtl,
			showCurrency,
			showPerMonth,
			backgroundColor,
			accentColor
		} = attributes;

		const blockProps = useBlockProps.save({
			className: `blockforge-pricing-table ${isRtl ? 'is-rtl' : 'is-ltr'}`
		});

		const getWhatsAppLink = (planTitle) => {
			const message = isRtl 
				? `שלום, אני מעוניין בחבילת ${planTitle}`
				: `Hello, I'm interested in the ${planTitle} plan`;
			return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
		};

		return (
			<div 
				{...blockProps}
				style={{
					'--bf-pricing-bg': backgroundColor,
					'--bf-pricing-accent': accentColor
				}}
			>
				<div className="blockforge-pricing-table__grid">
					{plans.map((plan) => (
						<div 
							key={plan.id}
							className={`blockforge-pricing-table__plan ${plan.highlighted ? 'blockforge-pricing-table__plan--highlighted' : ''}`}
						>
							{plan.highlighted && (
								<div className="blockforge-pricing-table__badge">
									{isRtl ? 'מומלץ' : 'Recommended'}
								</div>
							)}
							<div className="blockforge-pricing-table__header">
								<h3 className="blockforge-pricing-table__title">
									{isRtl ? plan.titleHe : plan.title}
								</h3>
								<div className="blockforge-pricing-table__price">
									{showCurrency && <span className="blockforge-pricing-table__currency">{plan.currency}</span>}
									<span className="blockforge-pricing-table__amount">{plan.price}</span>
									{showPerMonth && (
										<span className="blockforge-pricing-table__period">
											{isRtl ? '/ חודש' : '/ month'}
										</span>
									)}
								</div>
							</div>
							<ul className="blockforge-pricing-table__features">
								{(isRtl ? plan.featuresHe : plan.features).map((feature, idx) => (
									<li key={idx} className="blockforge-pricing-table__feature">
										<span className="blockforge-pricing-table__checkmark">✓</span>
										{feature}
									</li>
								))}
							</ul>
							<a 
								href={getWhatsAppLink(isRtl ? plan.titleHe : plan.title)}
								className="blockforge-pricing-table__cta"
								target="_blank"
								rel="noopener noreferrer"
							>
								{isRtl ? ctaTextHe : ctaText}
							</a>
						</div>
					))}
				</div>
			</div>
		);
	}
});
